#!/usr/bin/env python3
"""
Read Claude's last reply out loud in a smooth, natural female voice.

Runs as a Claude Code "Stop" hook (see .claude/settings.json): when Claude
finishes a turn, this script takes the final reply, cleans out markdown and
code, and speaks it.

Voice engines, best first:
  1. Microsoft neural voices through the free `edge-tts` package
     (default voice: en-US-AvaMultilingualNeural, a warm, natural female voice).
     Needs: `pip install edge-tts` and an internet connection.
  2. macOS built-in `say` with the best installed female voice (Ava/Zoe/Samantha).
  3. Windows built-in speech (Aria/Jenny/Zira).
  4. Linux espeak-ng / spd-say (works, but sounds robotic: install edge-tts).

Settings (environment variables, all optional):
  CLAUDE_VOICE            neural voice name   (default en-US-AvaMultilingualNeural)
                          other smooth female voices: en-US-JennyNeural,
                          en-US-EmmaMultilingualNeural, en-GB-SoniaNeural
  CLAUDE_VOICE_RATE       speed, e.g. "-5%" slower or "+10%" faster (default -5%)
  CLAUDE_VOICE_MAX_CHARS  longest text to read (default 6000)
  CLAUDE_VOICE_OFF=1      mute without removing the hook

It stays quiet while another app uses the microphone (a call or meeting) and
stops mid-sentence if one starts, on Windows and Linux. It also stays quiet
while the file ~/.claude/voice/muted exists.

Manual use:
  python3 speak.py --text "Hello there"     speak any text
  python3 speak.py --test                   speak a short test sentence
  python3 speak.py --text "Hi" --out a.mp3  save audio to a file, don't play
"""

import asyncio
import json
import os
import platform
import re
import shutil
import signal
import subprocess
import sys
import tempfile

DEFAULT_VOICE = "en-US-AvaMultilingualNeural"
DEFAULT_RATE = "-5%"
STATE_DIR = os.path.join(os.path.expanduser("~"), ".claude", "voice")
PID_FILE = os.path.join(STATE_DIR, "speaking.pid")
LAST_AUDIO = os.path.join(STATE_DIR, "last-reply.mp3")
MUTE_FILE = os.path.join(STATE_DIR, "muted")  # create this file to silence the voice


# --------------------------------------------------------------------------
# Getting the text
# --------------------------------------------------------------------------

def _text_of(content):
    """Return the plain text parts of a message's content."""
    if isinstance(content, str):
        return content
    parts = []
    if isinstance(content, list):
        for block in content:
            if isinstance(block, dict) and block.get("type") == "text":
                parts.append(block.get("text", ""))
    return "\n".join(p for p in parts if p)


def _is_real_user_prompt(entry):
    """A user entry typed by a person, not a tool result."""
    msg = entry.get("message") or {}
    content = msg.get("content")
    if isinstance(content, str):
        return True
    if isinstance(content, list):
        return any(isinstance(b, dict) and b.get("type") == "text" for b in content) and not any(
            isinstance(b, dict) and b.get("type") == "tool_result" for b in content
        )
    return False


def last_reply_from_transcript(path):
    """Collect the assistant text written since the user's last prompt."""
    try:
        with open(path, encoding="utf-8") as f:
            entries = [json.loads(line) for line in f if line.strip()]
    except (OSError, ValueError):
        return ""

    texts = []
    for entry in reversed(entries):
        kind = entry.get("type")
        if kind == "user" and _is_real_user_prompt(entry):
            break
        if kind == "assistant":
            text = _text_of((entry.get("message") or {}).get("content"))
            if text.strip():
                texts.append(text)
    texts.reverse()
    # The final paragraph(s) are the answer; earlier ones are progress notes.
    return texts[-1] if texts else ""


def text_from_hook_input(raw):
    try:
        data = json.loads(raw) if raw.strip() else {}
    except ValueError:
        return ""
    text = data.get("last_assistant_message") or ""
    if isinstance(text, (list, dict)):
        text = _text_of(text if isinstance(text, list) else text.get("content"))
    if not text and data.get("transcript_path"):
        text = last_reply_from_transcript(data["transcript_path"])
    return text


# --------------------------------------------------------------------------
# Making the text pleasant to listen to
# --------------------------------------------------------------------------

def clean_for_speech(text):
    t = text
    t = re.sub(r"```.*?```", " ", t, flags=re.S)               # code blocks
    t = re.sub(r"<[^>\n]+>", " ", t)                           # html/xml tags
    t = re.sub(r"!\[([^\]]*)\]\([^)]*\)", r"\1", t)            # images
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)             # links -> label
    t = re.sub(r"https?://\S+", "a link", t)                   # bare urls
    t = re.sub(r"`([^`]*)`", r"\1", t)                         # inline code
    t = re.sub(r"^\s{0,3}#{1,6}\s*", "", t, flags=re.M)        # headings
    t = re.sub(r"^\s*>\s?", "", t, flags=re.M)                 # quotes
    t = re.sub(r"^\s*[-*+]\s+", "", t, flags=re.M)             # bullets
    t = re.sub(r"^\s*\|?[\s:|-]+\|[\s:|-]*$", "", t, flags=re.M)  # table rules
    t = t.replace("|", ", ")
    t = re.sub(r"(\*\*|__|\*|_|~~)(?=\S)(.+?)(?<=\S)\1", r"\2", t)  # bold/italic
    t = re.sub(r"[*#~^]", "", t)
    t = t.replace("->", " to ").replace("=>", " to ").replace("&", " and ")
    t = re.sub(r":(\d+)\b", r" line \1", t)                    # file.py:42
    # one sentence per line becomes a pause instead of a run-on
    lines = [ln.strip() for ln in t.splitlines()]
    out = []
    for ln in lines:
        if not ln:
            continue
        if ln[-1] not in ".!?:;,":
            ln += "."
        out.append(ln)
    t = " ".join(out)
    t = re.sub(r"\s+", " ", t).strip()
    limit = int(os.environ.get("CLAUDE_VOICE_MAX_CHARS", "6000") or 6000)
    if len(t) > limit:
        cut = t[:limit]
        cut = cut[: max(cut.rfind(". "), cut.rfind("? "), cut.rfind("! ")) + 1] or cut
        t = cut + " The rest is on screen."
    return t


# --------------------------------------------------------------------------
# Speaking
# --------------------------------------------------------------------------

_current_player = None  # the playback process running right now


def _is_our_script(pid):
    """Guard against killing an unrelated process that reused an old PID."""
    try:
        cmd = subprocess.run(["ps", "-p", str(pid), "-o", "command="],
                             capture_output=True, text=True).stdout
        return "speak.py" in cmd
    except OSError:
        return False


def stop_previous():
    """Stop a reply that is still being read, so voices never overlap."""
    try:
        with open(PID_FILE) as f:
            pid = int(f.read().strip())
    except (OSError, ValueError):
        return
    if pid == os.getpid():
        return
    try:
        if platform.system() == "Windows":
            # /T also ends the player it started.
            subprocess.run(["taskkill", "/PID", str(pid), "/T", "/F"],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        elif _is_our_script(pid):
            os.kill(pid, signal.SIGTERM)  # its handler stops its player too
    except Exception:
        pass


def _on_terminate(signum, frame):
    if _current_player and _current_player.poll() is None:
        try:
            if platform.system() == "Windows":
                _current_player.kill()
            else:
                os.killpg(_current_player.pid, signal.SIGTERM)
        except Exception:
            pass
    os._exit(0)


def run_player(cmd):
    """Run a playback/speech command in its own process group and wait for it."""
    global _current_player
    kwargs = {"stdout": subprocess.DEVNULL, "stderr": subprocess.DEVNULL}
    if platform.system() == "Windows":
        kwargs["creationflags"] = 0x00000200  # CREATE_NEW_PROCESS_GROUP
    else:
        kwargs["start_new_session"] = True
    try:
        _current_player = subprocess.Popen(cmd, **kwargs)
    except OSError:
        return False
    _current_player.wait()
    return _current_player.returncode == 0


def split_into_chunks(text, size=350):
    """Split at sentence ends so the first part can play while the rest is made."""
    sentences = re.split(r"(?<=[.!?])\s+", text)
    chunks, cur = [], ""
    for s in sentences:
        if cur and len(cur) + len(s) + 1 > size:
            chunks.append(cur)
            cur = s
        else:
            cur = f"{cur} {s}".strip()
    if cur:
        chunks.append(cur)
    # a short first chunk means the voice starts sooner
    if chunks and len(chunks[0]) > 160:
        first = re.split(r"(?<=[.!?])\s+", chunks[0], maxsplit=1)
        if len(first) == 2:
            chunks[0:1] = first
    return chunks


def synth_neural(text, out_path):
    """Make an mp3 with a Microsoft neural voice. Returns True on success."""
    try:
        import edge_tts  # pip install edge-tts
    except ImportError:
        return False
    voice = os.environ.get("CLAUDE_VOICE", DEFAULT_VOICE)
    rate = os.environ.get("CLAUDE_VOICE_RATE", DEFAULT_RATE)

    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or None

    async def go():
        await edge_tts.Communicate(text, voice, rate=rate, proxy=proxy).save(out_path)

    try:
        asyncio.run(go())
        return os.path.getsize(out_path) > 0
    except Exception as e:  # offline, bad voice name, ...
        sys.stderr.write(f"neural voice failed: {e}\n")
        return False


def synth_neural_fast(text, out_path):
    """One mp3 for the whole text, made in parts at once and joined in order."""
    from concurrent.futures import ThreadPoolExecutor

    chunks = split_into_chunks(text)
    workdir = tempfile.mkdtemp(prefix="claude-voice-")
    paths = [os.path.join(workdir, f"{i:03d}.mp3") for i in range(len(chunks))]
    try:
        with ThreadPoolExecutor(max_workers=6) as pool:
            ok = list(pool.map(synth_neural, chunks, paths))
        if not chunks or not all(ok):
            return False
        with open(out_path, "wb") as out:  # the parts share one format, so they join cleanly
            for p in paths:
                with open(p, "rb") as f:
                    out.write(f.read())
        return True
    finally:
        shutil.rmtree(workdir, ignore_errors=True)


def play_file(path):
    system = platform.system()
    if system == "Darwin":
        return run_player(["afplay", path])
    if system == "Windows":
        ps = (
            "Add-Type -AssemblyName presentationCore;"
            "$p=New-Object System.Windows.Media.MediaPlayer;"
            "$p.Open([uri]'" + path.replace("'", "''") + "');"
            "while(-not $p.NaturalDuration.HasTimeSpan){Start-Sleep -Milliseconds 100};"
            "$p.Play();"
            "Start-Sleep -Milliseconds ([int]$p.NaturalDuration.TimeSpan.TotalMilliseconds + 300);"
            "$p.Close()"
        )
        return run_player(["powershell", "-NoProfile", "-Command", ps])
    for cmd in (
        ["mpv", "--no-video", "--really-quiet", path],
        ["ffplay", "-nodisp", "-autoexit", "-loglevel", "quiet", path],
        ["mpg123", "-q", path],
        ["cvlc", "--play-and-exit", "--quiet", path],
    ):
        if shutil.which(cmd[0]):
            return run_player(cmd)
    return False


def speak_builtin(text):
    """Offline fallback using the operating system's own voices."""
    system = platform.system()
    rate_pct = os.environ.get("CLAUDE_VOICE_RATE", DEFAULT_RATE)
    try:
        rate_delta = int(rate_pct.strip().rstrip("%"))
    except ValueError:
        rate_delta = 0

    if system == "Darwin":
        voices = subprocess.run(["say", "-v", "?"], capture_output=True, text=True).stdout
        voice = None
        for name in ("Ava (Premium)", "Zoe (Premium)", "Ava (Enhanced)", "Zoe (Enhanced)",
                     "Samantha (Enhanced)", "Ava", "Samantha"):
            if re.search(rf"^{re.escape(name)}\s", voices, flags=re.M):
                voice = name
                break
        wpm = str(int(185 * (1 + rate_delta / 100)))
        cmd = ["say", "-r", wpm] + (["-v", voice] if voice else []) + [text]
        return run_player(cmd)

    if system == "Windows":
        safe = text.replace("'", "''")
        ps = (
            "Add-Type -AssemblyName System.Speech;"
            "$s=New-Object System.Speech.Synthesis.SpeechSynthesizer;"
            "$v=$s.GetInstalledVoices()|%{$_.VoiceInfo.Name};"
            "foreach($n in 'Microsoft Aria','Microsoft Jenny','Microsoft Zira Desktop','Microsoft Zira'){"
            "  $m=$v|?{$_ -like \"$n*\"}|select -First 1; if($m){$s.SelectVoice($m);break}};"
            f"$s.Rate={max(-10, min(10, rate_delta // 10))};"
            f"$s.Speak('{safe}')"
        )
        return run_player(["powershell", "-NoProfile", "-Command", ps])

    if shutil.which("spd-say"):
        return run_player(["spd-say", "-w", "-t", "female1", text])
    for exe in ("espeak-ng", "espeak"):
        if shutil.which(exe):
            return run_player([exe, "-v", "en-us+f3", "-s", "160", text])
    return False


def _windows_mic_in_use():
    """Windows records, per app, when it last started and stopped using the
    microphone (the same record behind the taskbar's microphone icon).
    Started but not yet stopped means it is using the microphone now."""
    import winreg

    base = r"Software\Microsoft\Windows\CurrentVersion\CapabilityAccessManager\ConsentStore\microphone"

    def busy(key):
        try:
            start = winreg.QueryValueEx(key, "LastUsedTimeStart")[0]
            stop = winreg.QueryValueEx(key, "LastUsedTimeStop")[0]
            return start > 0 and stop == 0
        except OSError:
            return False

    def walk(path):
        try:
            key = winreg.OpenKey(winreg.HKEY_CURRENT_USER, path)
        except OSError:
            return False
        with key:
            i = 0
            while True:
                try:
                    name = winreg.EnumKey(key, i)
                except OSError:
                    return False
                i += 1
                sub = path + "\\" + name
                if name == "NonPackaged":
                    if walk(sub):
                        return True
                    continue
                try:
                    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, sub) as k:
                        if busy(k):
                            return True
                except OSError:
                    pass

    return walk(base)


def mic_in_use():
    """True when another app is recording from the microphone, such as a call."""
    try:
        system = platform.system()
        if system == "Windows":
            return _windows_mic_in_use()
        if system == "Linux" and shutil.which("pactl"):
            out = subprocess.run(["pactl", "list", "short", "source-outputs"],
                                 capture_output=True, text=True, timeout=3).stdout
            return bool(out.strip())
    except Exception:
        pass
    return False  # macOS: no simple check, so it does not hold back there


def keep_quiet():
    """Muted by hand, or a call or recording is using the microphone."""
    return os.path.exists(MUTE_FILE) or mic_in_use()


def _hush_when_mic_starts():
    """Stop talking the moment a call or recording starts mid-reply."""
    import threading
    import time

    def watch():
        while True:
            time.sleep(1)
            if keep_quiet():
                _on_terminate(None, None)

    threading.Thread(target=watch, daemon=True).start()


def speak(text, out_path=None):
    os.makedirs(STATE_DIR, exist_ok=True)
    if out_path:
        return synth_neural_fast(text, out_path)

    stop_previous()
    try:
        with open(PID_FILE, "w") as f:
            f.write(str(os.getpid()))
    except OSError:
        pass
    signal.signal(signal.SIGTERM, _on_terminate)

    # Cloud sessions have no speakers or microphone: nothing to hold back there.
    if os.environ.get("CLAUDE_CODE_REMOTE", "").lower() not in ("1", "true"):
        if keep_quiet():
            return True
        _hush_when_mic_starts()

    # Cloud sessions have no speakers: save the audio instead of playing it.
    if os.environ.get("CLAUDE_CODE_REMOTE", "").lower() in ("1", "true"):
        return synth_neural_fast(text, LAST_AUDIO)

    # Make the audio in parts, several at once, and play each part in order as
    # soon as it is ready: the voice starts within seconds even for long replies.
    from concurrent.futures import ThreadPoolExecutor

    chunks = split_into_chunks(text)
    workdir = tempfile.mkdtemp(prefix="claude-voice-")

    def make(i):
        path = os.path.join(workdir, f"{i:03d}.mp3")
        return path if synth_neural(chunks[i], path) else None

    pool = ThreadPoolExecutor(max_workers=4)
    try:
        jobs = [pool.submit(make, i) for i in range(len(chunks))]
        played_any = False
        for i, job in enumerate(jobs):
            path = job.result()
            if path and play_file(path):
                played_any = True
                continue
            # Neural voice unavailable (offline / not installed / no player):
            # read the rest with the computer's built-in voice.
            for j in jobs[i + 1:]:
                j.cancel()
            return speak_builtin(" ".join(chunks[i:])) or played_any
        return True
    finally:
        pool.shutdown(wait=False, cancel_futures=True)
        shutil.rmtree(workdir, ignore_errors=True)


def main():
    args = sys.argv[1:]
    if os.environ.get("CLAUDE_VOICE_OFF") in ("1", "true", "yes"):
        return 0

    out_path = None
    if "--out" in args:
        out_path = args[args.index("--out") + 1]

    if "--test" in args:
        text = "Hi! I'm your Claude voice. When I finish working, I'll read my answer to you, just like this."
    elif "--text" in args:
        text = clean_for_speech(args[args.index("--text") + 1])
    else:
        raw = sys.stdin.buffer.read().decode("utf-8", errors="replace")  # Windows would guess another encoding
        text = clean_for_speech(text_from_hook_input(raw))

    if not text:
        return 0
    ok = speak(text, out_path)
    return 0 if ok else 1


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        sys.exit(0)

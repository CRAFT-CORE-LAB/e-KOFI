#!/usr/bin/env python3
"""
Build the "Claude's voice" page for one reply: an mp3 of the reply in the
natural female voice, plus the page that plays it.

  python3 .claude/voice/build_page.py REPLY.txt OUT_DIR

REPLY.txt holds the reply exactly as sent in chat. OUT_DIR gets index.html and
reply-<time>.mp3 (a new name each time, so no browser plays an old copy).
Prints the two files as JSON, ready to publish with mode "replace".
"""
import json, os, re, subprocess, sys, time

here = os.path.dirname(os.path.abspath(__file__))
reply_file, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
for name in os.listdir(out_dir):  # old replies would otherwise pile up
    if name.startswith("reply-") and name.endswith(".mp3"):
        os.remove(os.path.join(out_dir, name))

text = open(reply_file, encoding="utf-8").read().strip()
audio = f"reply-{int(time.time())}.mp3"
speak = os.path.join(here, "..", "hooks", "speak.py")
subprocess.run([sys.executable, speak, "--text", text, "--out", os.path.join(out_dir, audio)], check=True)

page = open(os.path.join(here, "page.html"), encoding="utf-8").read()
blob = json.dumps({"audio": audio, "text": text}, ensure_ascii=False).replace("</", "<\\/")
page = re.sub(r'(<script type="application/json" id="data">).*?(</script>)',
              lambda m: m.group(1) + blob + m.group(2), page, flags=re.S)
with open(os.path.join(out_dir, "index.html"), "w", encoding="utf-8") as f:
    f.write(page)
print(json.dumps([{"as": "index.html", "path": os.path.abspath(os.path.join(out_dir, "index.html"))},
                  {"as": audio, "path": os.path.abspath(os.path.join(out_dir, audio))}]))

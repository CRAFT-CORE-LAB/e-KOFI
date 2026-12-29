# Read every reply aloud

The user wants every reply read aloud in a smooth, natural female voice (not robotic),
with nothing shown on screen.

- **Claude Code on the user's own computer (Windows):** the Stop hook in
  `.claude/settings.json` (`.claude/hooks/speak.py`) speaks each reply automatically
  through the speakers. It needs `pip install edge-tts`. It stays quiet while another
  app uses the microphone (a call or meeting), and stops mid-sentence if a call starts.
- **Cloud sessions (Claude app or web):** do not make or update the "Claude's voice"
  page. The user asked to stop showing it. The `.claude/voice/` page builder stays only
  for when they ask for it again.

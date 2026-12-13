# Read every reply aloud

The user wants every reply read aloud in a smooth, natural female voice (not robotic).

- **Claude Code on the user's own computer:** the Stop hook in `.claude/settings.json`
  (`.claude/hooks/speak.py`) speaks each reply automatically. It needs `pip install edge-tts`.
- **Cloud sessions (Claude app or web, `CLAUDE_CODE_REMOTE=true`):** there are no speakers,
  so at the end of every turn, before sending the final message:
  1. Write the final reply, exactly as it will be sent, to a file in the scratchpad.
  2. If `python3 -c "import edge_tts"` fails, run `pip install -q edge-tts`.
  3. Run `python3 .claude/voice/build_page.py <reply file> <scratchpad>/voice-page`.
     It prints the two files to publish.
  4. Publish them with `publish_files` to the "Claude's voice" artifact
     (slug `46b47f6e-c816-4b99-b289-c6a763fe638a`) with `mode: "replace"`, taking
     `base_version` from `get_artifact`.
  5. Send the reply text unchanged and end it with the page link:
     https://claude.ai/artifact/9jPxjWHkJ6iBe6ohYBRwPw
  
  If the voice server (`speech.platform.bing.com`) is blocked, say so in one line and
  still answer.

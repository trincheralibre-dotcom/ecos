#!/usr/bin/env python3
"""Generate only six authorized v17 voice assets with the existing cast and secret."""
import json
from pathlib import Path
import generate_timeline_voices as generator
generator.SCRIPTS = json.loads((generator.DIR/'scripts-v17.json').read_text(encoding='utf-8'))
generator.CLIPS = generator.SCRIPTS['clips']
if __name__ == '__main__':
    generator.main()

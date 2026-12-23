#!/usr/bin/env python3
import json
import generate_timeline_voices as generator
generator.SCRIPTS=json.loads((generator.DIR/'scripts-v20.json').read_text(encoding='utf-8'))
generator.CLIPS=generator.SCRIPTS['clips']
if __name__=='__main__': generator.main()

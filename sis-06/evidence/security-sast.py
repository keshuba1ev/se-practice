"""Small, explicitly limited source-pattern inspection, not a full SAST product."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]/'code'
sources='\n'.join(p.read_text() for p in (root/'src').glob('*.js'))
html=(root/'index.html').read_text()
checks={
 'no HTML interpretation sinks':not re.search(r'innerHTML|outerHTML|insertAdjacentHTML|document\.write',sources),
 'no dynamic code execution':not re.search(r'\beval\s*\(|new\s+Function',sources),
 'no client network clients':not re.search(r'\bfetch\s*\(|XMLHttpRequest|WebSocket',sources),
 'no inline event attributes':not re.search(r'\son[a-z]+\s*=',html,re.I),
 'CSP connection restriction present':"connect-src 'none'" in html,
 'CSP script restriction present':"script-src 'self'" in html,
 'no secret-shaped source keys':not re.search(r'VITE_\w*(?:KEY|TOKEN|SECRET)|sk-[A-Za-z0-9]{20,}',sources),
}
print(json.dumps({'scope':'own code/src and index.html only','limitations':'Pattern checks miss semantic vulnerabilities, dependencies and hosted platform internals.','checks':checks,'issues':sum(not x for x in checks.values())},indent=2))
raise SystemExit(0 if all(checks.values()) else 1)

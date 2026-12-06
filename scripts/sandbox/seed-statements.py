import json,pathlib,sqlite3
statements=[]
current=''
for char in pathlib.Path('scripts/sandbox/seed.sql').read_text():
    current+=char
    if char==';' and sqlite3.complete_statement(current):
        statements.append(current.strip())
        current=''
if current.strip():
    raise SystemExit('Incomplete sandbox SQL statement')
print(json.dumps(statements))

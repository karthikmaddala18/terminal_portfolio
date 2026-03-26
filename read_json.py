import json
with open('C:\\Desktop\\Portfolio\\portfolio\\dump_projects.json', 'r', encoding='utf-16le') as f:
    data = json.load(f)
with open('c:\\Users\\karth\\.gemini\\antigravity\\scratch\\portfolio-new\\out.txt', 'w') as out:
    for p in data:
        out.write(f"Title: {p['fields']['title']}\n")
        out.write(f"Desc: {p['fields']['description'][:150]}\n")
        out.write(f"Tech: {p['fields']['tech_stack']}\n---\n")

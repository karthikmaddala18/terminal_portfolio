import sqlite3
import json

db_path = r'c:\Users\karth\portfolio\db.sqlite3'
out_path = r'c:\Users\karth\.gemini\antigravity\scratch\portfolio-new\extract_out.txt'
with open(out_path, 'w') as f:
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = cursor.fetchall()
        f.write("Tables: " + str([t[0] for t in tables]) + "\n\n")
        
        project_table = [t[0] for t in tables if 'project' in t[0].lower()]
        for pt in project_table:
            f.write(f"Querying {pt}:\n")
            cursor.execute(f"SELECT * FROM {pt};")
            cols = [description[0] for description in cursor.description]
            rows = cursor.fetchall()
            for row in rows:
                f.write(json.dumps(dict(zip(cols, row)), indent=2) + "\n")
            
        conn.close()
    except Exception as e:
        f.write("Error: " + str(e))

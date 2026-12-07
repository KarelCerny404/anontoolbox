import sqlite3

__all__ = ["create_table", "query", "dml"]

def connect():
    con = sqlite3.connect("database.db")
    cur = con.cursor()
    return con, cur

def create_table():
    con, cur = connect()
    try:
        cur.execute("""
            CREATE TABLE IF NOT EXISTS user (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                alias TEXT,
                email TEXT
            )
        """)
        con.commit()
    finally:
        con.close()

def query(query, params=()):
    con, cur = connect()
    try:
        resp = cur.execute(query, params)
        return resp.fetchall()
    finally:
        con.close()

def dml(dml, params=()):
    con, cur = connect()
    try:
        cur.execute(dml, params)
        con.commit()
    finally:
        con.close()
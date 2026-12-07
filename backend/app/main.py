from . import database, resend, input_handle
from fastapi import FastAPI
import os 

DOMAIN_NAME = os.getenv("DOMAIN_NAME")

database.create_table()

app = FastAPI(title="Anontoolbox")

@app.get("/api/v1/health")
async def health_check():
    return {"status": "ok"}

@app.post("/api/v1/generate")
def generate_alias(data: dict[str, Any]):
    email = data.get("email")
    alias = data.get("alias")
    address = f"{alias}@{DOMAIN_NAME}"

    syntaxResp = input_handle.check_syntax(email, alias)
    if syntaxResp != True:
        return {
            "status": False,
            "error": syntaxResp,
            "address": False
        }

    resp = database.query("""
        SELECT id
        FROM user
        WHERE alias = ?
    """, (alias,))

    if resp:
        existResp = False
    else:
        existResp = True

    if not existResp:
        return {
            "status": False,
            "error": "Alias already used, try other one",
            "address": address
        }

    database.dml("""
        INSERT INTO user (alias, email)
        VALUES (?, ?)
    """, (alias, email))

    return {
        "status": True,
        "error": False,
        "address": address
    }

@app.post("/api/v1/webhook/receive")
def forward_email(dataObject: dict[str, Any]):
    id = dataObject["data"]["email_id"]
    to = dataObject["data"]["to"]
    for receiver in to:
        alias = receiver[0:receiver.index("@")]
        emailRow = database.query("""
            SELECT email
            FROM user
            WHERE alias = ?
        """, (alias,))
        email = emailRow[0][0]
        resend.forward(id, receiver, email)
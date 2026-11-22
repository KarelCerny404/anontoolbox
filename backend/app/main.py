from fastapi import FastAPI
from pydantic import BaseModel
import os

class GenerateRequest(BaseModel):
    email: str
    alias: str

def check_input_syntax(email: str, alias: str) -> bool | str:
    if email == "":
        return "email must not be empty"
    if alias == "":
        return "alias must not be empty"
    if email[0] == ".":
        return "email must not begin with a dot (.)"
    if alias[0] == ".":
        return "alias must not begin with a dot (.)"
    if email[0] == "@":
        return "email must not begin with an at (@)"
    if len(alias) < 3:
        return "alias must be 3 characters or longer"
    if len(email) < 6:
        return "email must be 6 characters or longer"
    if ".." in email:
        return "email must not contain two or more consequtive dots (..)"
    if ".." in alias:
        return "alias must not contain two or more consequtive dots (..)"
    
    illegal_email_chars = set(" \t()< >[]:;\\,\"".replace(" ", ""))

    if any(char in illegal_email_chars for char in email):
        return "email must not contain illegal characters"

    if email.count("@") != 1:
        return "email must contain exactly 1 at (@)"

    at_position = email.index("@")
    domain = email[at_position + 1:]
    local_part = email[:at_position]

    if domain.startswith("-"):
        return "first character of domain must not be a dash (-)"

    if domain.endswith("."):
        return "last character of domain must not be a dot (.)"

    domain_label = domain.split(".", 1)[0]
    if len(domain_label) > 63:
        return "email domain label must not be longer than 63 characters"

    if "." not in domain:
        return "email must be in the right format"

    if "_" in domain:
        return "email domain part must not contain an underscore (_)"
    
    illegal_alias_chars = set(" \t()< >[]:;\\,\\\"@".replace(" ", ""))
    if any(char in illegal_alias_chars for char in alias):
        return "alias must not contain illegal characters"

    return True


app = FastAPI(title="Anontoolbox")
EMAIL_DOMAIN = os.getenv("EMAIL_DOMAIN", "example.org")

@app.get("/api/v1/health")
async def health_check():
    return {"status": "ok"}

@app.post("/api/v1/generate")
async def generate_alias(data: GenerateRequest):
    resp = check_input_syntax(data.email, data.alias)
    if resp != True:
        status = False
        error = resp
    else:
        status = True
        error = False
    return {
        "status": status,
        "error": error,
        "address": data.alias + "@" + EMAIL_DOMAIN
    }
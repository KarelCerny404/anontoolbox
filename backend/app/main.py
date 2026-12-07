from contextlib import asynccontextmanager
from .database import get_session, create_db_and_tables, EmailAlias
from sqlmodel import Session
from fastapi import Depends, FastAPI
from pydantic import BaseModel
from sqlalchemy import select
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

def check_alias_existence(session: Session, alias: str) -> bool:
    stmt = select(EmailAlias).where(EmailAlias.alias == alias)
    resp = session.scalars(stmt).all()
    if (resp == []):
        return True
    else:
        return False


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield

app = FastAPI(title="Anontoolbox", lifespan=lifespan)
EMAIL_DOMAIN = os.getenv("EMAIL_DOMAIN", "example.org")

@app.get("/api/v1/health")
async def health_check():
    return {"status": "ok"}

@app.post("/api/v1/generate")
def generate_alias(data: GenerateRequest, session: Session = Depends(get_session)):
    syntaxResp = check_input_syntax(data.email, data.alias)
    if syntaxResp != True:
        return {
            "status": False,
            "error": syntaxResp,
            "address": False
        }

    address = f"{data.alias}@{EMAIL_DOMAIN}"

    existResp = check_alias_existence(session, address)

    if (existResp == False):
        return {
            "status": False,
            "error": "Alias already generated, try other one",
            "address": address
        }

    emailAlias = EmailAlias(
        alias = address, 
        email = data.email,
        active = True
    )

    session.add(emailAlias)
    session.commit()
    session.refresh(emailAlias)

    return {
        "status": True,
        "error": False,
        "address": address
    }
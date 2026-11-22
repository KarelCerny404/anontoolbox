from collections.abc import Generator
from sqlmodel import Field, Session, SQLModel, create_engine

engine = create_engine("sqlite:///database.db")

class EmailAlias(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    alias: str
    email: str
    active: bool = True

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session 
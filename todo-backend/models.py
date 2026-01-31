from sqlalchemy import create_engine, Column, Integer, String, Boolean
from database import Base


class Todo(Base):
    __tablename__ = "Todos"

    id  = Column(Integer, primary_key=True, index=True)
    task = Column(String, nullable=False)
    status = Column(Boolean, default=False)
    
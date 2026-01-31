from fastapi import FastAPI, Depends
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from database import engine
from models import Todo, Base
from sqlalchemy.orm import Session 
from database import SessionLocal

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(                 # Frontend CORS check
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Todo_Create(BaseModel):
    title : str


class TodoSchema(BaseModel) :
    id : int
    task : str
    status : bool=False

# Todos = {}

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get('/test')                                               # Testing Backend Connection to Frontend
async def test_api():
    return {"message":" Backend Connected Successfully..."}

@app.post('/todos')                                             # Creating/Adding
async def create_todos(obj1:Todo_Create , db : Session = Depends(get_db)) :
    new_todo = Todo(
                task = obj1.title,
                status = False
                    )
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return new_todo

@app.get('/todos')                                              # Getting All
async def get_todos(db: Session = Depends(get_db)) :
    todos = db.query(Todo).all()
    return todos

@app.get('/todos/{id}')                                         # Getting One
async def get_todos_by_id(id:int , db : Session = Depends(get_db)) :
    x = db.query(Todo).filter(Todo.id == id).first()
    return x 
    
@app.delete('/todos/{id}')                                      # Deleting One
async def delete_todo(id:int , db : Session = Depends(get_db)) :
    x = db.query(Todo).filter(Todo.id == id).first()
    if x is None:
        return {"error":"Todo not Found"}
    else:
        db.delete(x)
        db.commit()
    return {"message": f"Todo {id} deleted"}
    
@app.delete('/todos')
async def delete_all_todo(db : Session = Depends(get_db)):
    db.query(Todo).delete()
    db.commit()
    return {"message": "all todo's are deleted..."}
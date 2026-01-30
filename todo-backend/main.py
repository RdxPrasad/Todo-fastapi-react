from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Todo_Create(BaseModel):
    title : str


class Todo(BaseModel) :
    id : int
    task : str
    status : bool=False

Todos = {}

@app.get('/test')                                               # Testing Backend Connection to Frontend
async def test_api():
    return {"message":" Backend Connected Successfully..."}

@app.post('/todos')                                             # Creating/Adding
async def create_todos(obj1:Todo_Create) :
    new_id = len(Todos) + 1
    
    x = Todo( id=new_id ,
             task=obj1.title,
             status=False
            )
    Todos[new_id] = x
    return x

@app.get('/todos')                                              # Getting All
async def get_todos() :
    return Todos

@app.get('/todos/{id}')                                         # Getting One
async def get_todos_by_id(id:int) :
    if id not in Todos :
        return {"error": f"no {id} id present in Todo!!!"}
    else:
        return Todos[id]
    
@app.delete('/todos/{id}')                                      # Deleting One
async def delete_todo(id:int) :
    for key in Todos :
        if key == id :
            del Todos[key]
            return {"message":f" deleted {id} id from Todo..."}
    else:
        return "error : no such id found!!!"
    
@app.delete('/todos')
async def delete_all_todo():
    Todos.clear()
    return {"message": "all todo's are deleted..."}
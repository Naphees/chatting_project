from fastapi import FastAPI
from routes.user_routes import router
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel,EmailStr
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8081"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(router)



@app.get("/wel")
def welcome():
    return {
        "message":"Welcome Dear!"
    }

class LoginSchema(BaseModel):
    email: EmailStr
    password: str

@app.post("/api/auth/login")
def loginHandle(data:LoginSchema):
    print(data.email,data.password)
    return {
        "message":"Login successfully"
    }
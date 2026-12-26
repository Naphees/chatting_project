from fastapi import APIRouter

from models.user_model import User

from controllers.user_controller import create_user_controller

router = APIRouter()

@router.post("/users")
async def create_user_route(user:User):
    result = await create_user_controller(user)
    return {
        "message":"User created",
        "data":result
    }
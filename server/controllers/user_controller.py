from services.user_service import create_user
from models.user_model import User


async  def create_user_controller(user:User):
    try:
        result = await create_user(user.name,user.email)
        return result

    except:
        pass
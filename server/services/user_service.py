import asyncio

async def create_user(name:str,email:str):
    # Pretend we are doing database work
    await asyncio.sleep(1)
    return {
        "name":name,
        "email":email
    }
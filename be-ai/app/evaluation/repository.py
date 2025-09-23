from motor.motor_asyncio import AsyncIOMotorDatabase

async def get_article_by_id(db: AsyncIOMotorDatabase, article_id):
    return await db.get_collection("articles").find_one({"_id": article_id})

async def create_evaluation(db: AsyncIOMotorDatabase, evaluation_data):
    collection = db.get_collection("evaluations")
    await collection.insert_one(evaluation_data)
    
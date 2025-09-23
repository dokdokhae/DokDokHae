from motor.motor_asyncio import AsyncIOMotorDatabase
from bson import ObjectId
from bson.errors import InvalidId

async def get_article_by_id(db: AsyncIOMotorDatabase, article_id):
    try:
        obj_id = ObjectId(article_id)
    except InvalidId:
        obj_id = article_id
    return await db.get_collection("article").find_one({"_id": obj_id})

async def create_evaluation(db: AsyncIOMotorDatabase, evaluation_data):
    collection = db.get_collection("evaluations")
    await collection.insert_one(evaluation_data)

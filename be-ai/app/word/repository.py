from motor.motor_asyncio import AsyncIOMotorDatabase

class VocabRepository:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db

    async def get_cefr_vocab(self):
        collection = self.db.get_collection("cefr")
        cursor = collection.find({})
        return {doc["word"]: doc["cefr"] for doc in await cursor.to_list(length=None)}

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

from app.core.config import settings

_client: AsyncIOMotorClient | None = None
_db: AsyncIOMotorDatabase | None = None


def is_mongo_enabled() -> bool:
    return bool(settings.mongodb_uri)


async def connect_mongo() -> None:
    global _client, _db
    if not is_mongo_enabled() or _client is not None:
        return

    _client = AsyncIOMotorClient(settings.mongodb_uri)
    _db = _client[settings.mongodb_db]


async def disconnect_mongo() -> None:
    global _client, _db
    if _client is not None:
        _client.close()
    _client = None
    _db = None


def get_db() -> AsyncIOMotorDatabase | None:
    return _db

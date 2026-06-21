from pydantic import BaseModel

class WatchlistCreate(BaseModel):
    symbol: str
    user_id: int
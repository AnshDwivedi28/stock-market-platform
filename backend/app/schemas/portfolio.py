from pydantic import BaseModel

class BuyStockRequest(BaseModel):

    user_id: int
    symbol: str
    quantity: int
    buy_price: float
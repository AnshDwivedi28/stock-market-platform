from fastapi import APIRouter
from fastapi import Depends
import yfinance as yf

from sqlalchemy.orm import Session

from app.db.database import SessionLocal

from app.models.portfolio import Portfolio

from app.schemas.portfolio import (
    BuyStockRequest
)

router = APIRouter(
    prefix="/portfolio",
    tags=["Portfolio"]
)

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.post("/buy")
def buy_stock(
    data: BuyStockRequest,
    db: Session = Depends(get_db)
):

    position = Portfolio(
        user_id=data.user_id,
        symbol=data.symbol,
        quantity=data.quantity,
        buy_price=data.buy_price
    )

    db.add(position)

    db.commit()

    db.refresh(position)

    return {
        "message": "Stock Purchased"
    }



@router.get("/{user_id}")
def get_portfolio(
    user_id: int,
    db: Session = Depends(get_db)
):

    positions = (
        db.query(Portfolio)
        .filter(
            Portfolio.user_id == user_id
        )
        .all()
    )

    result = []

    for position in positions:

        stock = yf.Ticker(
            position.symbol
        )

        info = stock.info

        current_price = (
            info.get(
                "currentPrice"
            )
        )

        profit = (
            current_price
            - position.buy_price
        ) * position.quantity

        result.append(
            {
                "symbol":
                    position.symbol,

                "quantity":
                    position.quantity,

                "buy_price":
                    position.buy_price,

                "current_price":
                    current_price,

                "profit":
                    round(
                        profit,
                        2
                    )
            }
        )

    return result
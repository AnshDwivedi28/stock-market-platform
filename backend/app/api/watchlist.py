from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import SessionLocal
from app.models.watchlist import Watchlist
from app.schemas.watchlist import WatchlistCreate

router = APIRouter(
    prefix="/watchlist",
    tags=["Watchlist"]
)

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.post("/add")
def add_stock(
    data: WatchlistCreate,
    db: Session = Depends(get_db)
):

    item = Watchlist(
        symbol=data.symbol,
        user_id=data.user_id
    )

    db.add(item)

    db.commit()

    return {
        "message": "Added"
    }


@router.get("/{user_id}")
def get_watchlist(
    user_id: int,
    db: Session = Depends(get_db)
):

    watchlist = (
        db.query(Watchlist)
        .filter(
            Watchlist.user_id == user_id
        )
        .all()
    )

    return watchlist
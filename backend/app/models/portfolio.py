from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import ForeignKey

from app.db.database import Base

class Portfolio(Base):

    __tablename__ = "portfolio"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    symbol = Column(
        String(20)
    )

    quantity = Column(
        Integer
    )

    buy_price = Column(
        Float
    )
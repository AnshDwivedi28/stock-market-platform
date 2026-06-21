from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.database import Base, engine
from app.models.user import User
from app.api.stocks import router as stock_router
from app.api.auth import router as auth_router
from app.models.watchlist import Watchlist
from app.api.watchlist import router as watchlist_router
from app.models.portfolio import Portfolio
from app.api.portfolio import (router as portfolio_router)


Base.metadata.create_all(bind=engine)

app = FastAPI(title="Stock Platform")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(stock_router)
app.include_router(watchlist_router)
app.include_router(portfolio_router)

@app.get("/")
def root():
    return {"message": "Backend Running"}
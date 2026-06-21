from fastapi import APIRouter
import yfinance as yf

router = APIRouter(
    prefix="/stocks",
    tags=["Stocks"]
)

@router.get("/{symbol}")
def get_stock(symbol: str):

    stock = yf.Ticker(symbol)

    info = stock.info

    return {
        "symbol": symbol.upper(),
        "name": info.get("longName"),
        "price": info.get("currentPrice"),
        "sector": info.get("sector"),
        "market_cap": info.get("marketCap"),
    }
@router.get("/{symbol}/history")
def get_stock_history(symbol: str):

    stock = yf.Ticker(symbol)

    history = stock.history(
        period="1y"
    )

    data = []

    for index, row in history.iterrows():

        data.append(
            {
                "date": index.strftime("%Y-%m-%d"),
                "close": round(
                    float(row["Close"]),
                    2
                )
            }
        )

    return data
@router.get("/trending/list")
def trending_stocks():

    symbols = [
        "AAPL",
        "MSFT",
        "GOOGL",
        "NVDA",
        "TSLA"
    ]

    stocks = []

    for symbol in symbols:

        stock = yf.Ticker(symbol)

        info = stock.info

        stocks.append(
            {
                "symbol": symbol,
                "name": info.get("longName"),
                "price": info.get("currentPrice")
            }
        )

    return stocks
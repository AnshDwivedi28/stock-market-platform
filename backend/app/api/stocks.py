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

@router.get("/{symbol}/news")
def get_stock_news(symbol: str):

    stock = yf.Ticker(symbol)

    try:

        news = stock.news

        if not news:
            return []

        result = []

        for article in news[:10]:

            result.append(
                {
                    "title": article.get(
                        "title",
                        "No Title"
                    ),

                    "publisher": article.get(
                        "publisher",
                        "Unknown"
                    ),

                    "link": article.get(
                        "link",
                        "#"
                    )
                }
            )

        return result

    except Exception as e:

        print(e)

        return []

@router.get("/{symbol}/summary")
def get_stock_summary(symbol: str):

    stock = yf.Ticker(symbol)

    info = stock.info

    name = info.get(
        "longName",
        symbol
    )

    sector = info.get(
        "sector",
        "Unknown"
    )

    price = info.get(
        "currentPrice",
        0
    )

    market_cap = info.get(
        "marketCap",
        0
    )

    summary = f"""
{name} operates in the {sector} sector.

Current stock price is ${price}.

Market capitalization is {market_cap}.

This company is actively tracked by investors and can be analyzed further using price history, news and portfolio metrics.
"""

    return {
        "summary": summary
    }
    
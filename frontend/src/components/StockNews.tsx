import type {
  NewsArticle,
} from "../types/news";

interface Props {

  news:
    NewsArticle[];
}

function StockNews({
  news,
}: Props) {

  return (

    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-4">
        Latest News
      </h2>

      <div className="space-y-3">

        {news.map(
          (
            article,
            index
          ) => (

            <a
              key={index}
              href={
                article.link
              }
              target="_blank"
              rel="noreferrer"
              className="block bg-slate-800 p-4 rounded hover:bg-slate-700"
            >

              <h3 className="font-semibold">
                {
                  article.title
                }
              </h3>

              <p>
                {
                  article.publisher
                }
              </p>

            </a>
          )
        )}

      </div>

    </div>
  );
}

export default StockNews;
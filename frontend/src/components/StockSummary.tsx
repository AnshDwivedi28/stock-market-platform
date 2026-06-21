interface Props {
  summary: string;
}

function StockSummary({
  summary,
}: Props) {

  return (

    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-4">
        AI Summary
      </h2>

      <div className="bg-slate-800 p-4 rounded">

        <p>
          {summary}
        </p>

      </div>

    </div>
  );
}

export default StockSummary;
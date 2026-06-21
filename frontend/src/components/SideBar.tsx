function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">
        Stocks
      </h1>

      <ul className="space-y-4">
        <li>Dashboard</li>
        <li>Watchlist</li>
        <li>Portfolio</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
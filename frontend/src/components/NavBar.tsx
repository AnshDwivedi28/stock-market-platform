import {
  useAuth,
} from "../contexts/AuthContext";

function Navbar() {
  const {
    logout,
  } = useAuth();

  return (
    <header className="bg-slate-800 h-16 flex items-center justify-between px-6 text-white">
      <h2 className="font-semibold text-xl">
        Stock Research Platform
      </h2>

      <button
        onClick={logout}
        className="bg-red-500 px-4 py-2 rounded"
      >
        Logout
      </button>
    </header>
  );
}

export default Navbar;
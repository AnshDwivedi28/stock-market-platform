import {
  useAuth,
} from "../contexts/AuthContext";

import {
  useNavigate
} from "react-router-dom";

function Navbar() {
  const {
    logout,
  } = useAuth();

  const navigate =
  useNavigate();

  return (
    <header className="bg-slate-800 h-16 flex items-center justify-start px-6 m-2 text-white">
      <h2 className="font-semibold text-xl mr-65">
        Stock Research Platform
      </h2>

 <button
  onClick={() =>
    navigate(
      "/portfolio"
    )
  }
  className="bg-green-600 px-4  py-2 mr-4 rounded"
>
  Portfolio
</button>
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
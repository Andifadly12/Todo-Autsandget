import { Link, useNavigate } from "react-router";
import { useAuthStore } from "../../store/AuthStore";

const Navbar = () => {
  const navigate = useNavigate();
  const outh = useAuthStore((state) => state.logout);

  const handleLogin = () => {
    outh();
    navigate("/login");
  };
  return (
    <nav className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold">
        MiniTask
      </Link>

      {/* Right menu */}
      <div className="flex items-center gap-4 text-sm">
        <Link to="/edit" className="hover:text-yellow-400 transition">
          Edit
        </Link>

        <Link to="/delete" className="hover:text-red-400 transition">
          Delete
        </Link>

        <button
          className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg transition"
          onClick={handleLogin}
        >
          out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

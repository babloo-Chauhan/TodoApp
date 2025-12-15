import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="text-xl font-bold">
                TodoApp
            </Link>

            {/* Right Side */}
            <div className="flex gap-4 items-center">
                {!token ? (
                    <>
                        <Link
                            to="/login"
                            className="hover:text-blue-400 transition"
                        >
                            Login
                        </Link>
                        {/* <Link
                            to="/register"
                            className="hover:text-green-400 transition"
                        >
                            Register
                        </Link> */}
                    </>
                ) : (
                    <button
                        onClick={logout}
                        className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 transition"
                    >
                        Logout
                    </button>
                )}
            </div>
        </nav>
    );
}

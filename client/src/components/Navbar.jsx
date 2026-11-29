import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <header className="border-b border-neutral-200 bg-white">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
        <Link to="/" className="text-lg font-semibold">
          LayaBhai
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link to="/dashboard" className="hover:underline">
                Dashboard
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:underline">
                  Admin
                </Link>
              )}
              <span className="text-neutral-500">{user.name}</span>
              <button
                onClick={handleLogout}
                className="rounded-md border border-neutral-300 px-3 py-1 hover:bg-neutral-100"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-neutral-900 px-3 py-1 text-white hover:bg-neutral-700"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
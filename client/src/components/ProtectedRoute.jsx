import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// A guard at the door of a page.
// - not logged in  -> send to login
// - wrong role     -> show "not allowed"
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="p-8 text-neutral-500">Loading...</p>;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <main className="mx-auto max-w-xl px-6 py-16">
        <h1 className="text-2xl font-semibold">Not allowed</h1>
        <p className="mt-2 text-neutral-600">
          Your account type ({user.role}) cannot open this page.
        </p>
      </main>
    );
  }

  return children;
}
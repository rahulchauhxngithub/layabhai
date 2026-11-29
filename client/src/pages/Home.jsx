import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
  const { user } = useAuth();
  const [state, setState] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    api('/health')
      .then((data) => setState({ loading: false, data, error: null }))
      .catch((error) => setState({ loading: false, data: null, error: error.message }));
  }, []);

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-3xl font-semibold">LayaBhai</h1>
      <p className="mt-2 text-neutral-600">Aap bolo, bhai laya.</p>

      <div className="mt-6 flex gap-3">
        {user ? (
          <Link to="/dashboard" className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700">
            Go to dashboard
          </Link>
        ) : (
          <>
            <Link to="/register" className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700">
              Sign up
            </Link>
            <Link to="/login" className="rounded-md border border-neutral-300 px-4 py-2 text-sm hover:bg-neutral-100">
              Log in
            </Link>
          </>
        )}
      </div>

      <section className="mt-10 rounded-lg border border-neutral-300 bg-white p-5">
        <h2 className="font-medium">Server status</h2>

        {state.loading && <p className="mt-2 text-neutral-500">Checking...</p>}

        {state.error && (
          <p className="mt-2 text-red-700">
            Cannot reach the server: {state.error}. Is it running on port 5000?
          </p>
        )}

        {state.data && (
          <dl className="mt-3 grid grid-cols-2 gap-y-1 text-sm">
            <dt className="text-neutral-500">Server</dt>
            <dd className="text-green-700">{state.data.status}</dd>
            <dt className="text-neutral-500">Database</dt>
            <dd>{state.data.database}</dd>
            <dt className="text-neutral-500">Running for</dt>
            <dd>{state.data.uptimeSeconds} seconds</dd>
          </dl>
        )}
      </section>
    </main>
  );
}
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import FormField from '../components/FormField.jsx';
import { toFieldErrors } from '../lib/formErrors.js';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = location.state?.from || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={goTo} replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setFieldErrors({});

    try {
      await login(form);
      navigate(goTo, { replace: true });
    } catch (err) {
      setError(err.message);
      setFieldErrors(toFieldErrors(err.details));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-2xl font-semibold">Welcome back</h1>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <FormField label="Email" name="email" type="email" value={form.email} onChange={onChange} error={fieldErrors.email} />
        <FormField label="Password" name="password" type="password" value={form.password} onChange={onChange} error={fieldErrors.password} />

        {error && <p className="text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-md bg-neutral-900 py-2 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-60"
        >
          {busy ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p className="mt-4 text-sm text-neutral-600">
        New here?{' '}
        <Link to="/register" className="text-blue-700 underline">
          Create an account
        </Link>
      </p>
    </main>
  );
}
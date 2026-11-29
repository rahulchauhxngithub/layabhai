import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import FormField from '../components/FormField.jsx';
import { toFieldErrors } from '../lib/formErrors.js';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'customer',
  });
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setFieldErrors({});

    try {
      const payload = { ...form };
      if (!payload.phone) delete payload.phone;
      await register(payload);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
      setFieldErrors(toFieldErrors(err.details));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-2xl font-semibold">Create your account</h1>
      <p className="mt-1 text-sm text-neutral-600">Aap bolo, bhai laya.</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <FormField label="Full name" name="name" value={form.name} onChange={onChange} error={fieldErrors.name} />
        <FormField label="Email" name="email" type="email" value={form.email} onChange={onChange} error={fieldErrors.email} />
        <FormField label="Mobile number (optional)" name="phone" inputMode="numeric" value={form.phone} onChange={onChange} error={fieldErrors.phone} />
        <FormField label="Password" name="password" type="password" value={form.password} onChange={onChange} error={fieldErrors.password} />

        <FormField label="I want to join as" error={fieldErrors.role}>
          <select
            name="role"
            value={form.role}
            onChange={onChange}
            className="mt-1 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"
          >
            <option value="customer">Customer (I want to order)</option>
            <option value="shopkeeper">Shopkeeper (I own a shop)</option>
            <option value="rider">Rider (I will deliver)</option>
          </select>
        </FormField>

        {error && <p className="text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-md bg-neutral-900 py-2 text-sm font-medium text-white hover:bg-neutral-700 disabled:opacity-60"
        >
          {busy ? 'Creating...' : 'Sign up'}
        </button>
      </form>

      <p className="mt-4 text-sm text-neutral-600">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-700 underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-neutral-600">This page does not exist.</p>
      <Link to="/" className="mt-4 inline-block text-blue-700 underline">
        Go to the home page
      </Link>
    </main>
  );
}

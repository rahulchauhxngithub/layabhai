// Practice page: only admins can open it (see ProtectedRoute in App.jsx)
export default function AdminArea() {
  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Admin area</h1>
      <p className="mt-2 text-neutral-600">
        If you can see this page, your role check works. Shop and rider approvals will live here.
      </p>
    </main>
  );
}
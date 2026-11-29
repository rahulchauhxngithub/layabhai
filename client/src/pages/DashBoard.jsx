import { useAuth } from '../context/AuthContext.jsx';

// What each kind of person will do here (we build these next)
const ROLE_INFO = {
  customer: {
    title: 'Customer',
    text: 'Soon you will find shops near you, fill your cart and track your order live.',
  },
  shopkeeper: {
    title: 'Shopkeeper',
    text: 'Soon you will add your shop, list products and accept orders.',
  },
  rider: {
    title: 'Rider',
    text: 'Soon you will see nearby orders and share your live location.',
  },
  admin: {
    title: 'Admin',
    text: 'You will approve shops and riders and keep the platform healthy.',
  },
};

export default function Dashboard() {
  const { user } = useAuth();
  const info = ROLE_INFO[user.role];

  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Namaste, {user.name}</h1>
      <p className="mt-1 text-sm text-neutral-500">{user.email}</p>

      <section className="mt-6 rounded-lg border border-neutral-300 bg-white p-5">
        <h2 className="font-medium">You are a {info.title}</h2>
        <p className="mt-2 text-neutral-600">{info.text}</p>
      </section>
    </main>
  );
}
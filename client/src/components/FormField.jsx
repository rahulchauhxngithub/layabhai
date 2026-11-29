// One label + one input + its error message
export default function FormField({ label, name, error, children, ...inputProps }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {children || (
        <input
          name={name}
          className={`mt-1 w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-400 ${
            error ? 'border-red-500' : 'border-neutral-300'
          }`}
          {...inputProps}
        />
      )}
      {error && <span className="mt-1 block text-xs text-red-700">{error}</span>}
    </label>
  );
}
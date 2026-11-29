// Turns the server's list of problems into { fieldName: message }
export function toFieldErrors(details) {
  const out = {};
  (details || []).forEach((d) => {
    if (d.field && !out[d.field]) out[d.field] = d.message;
  });
  return out;
}
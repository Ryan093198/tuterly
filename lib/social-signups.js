// Validation for the tuterly.app early-access form (app/api/social-signup).
const ROLES = ["student", "parent"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normaliseSocialSignup(body) {
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) return null;
  const role = ROLES.includes(body.role) ? body.role : "student";
  const src = typeof body.source_page === "string" ? body.source_page.trim() : "";
  const source_page = src.startsWith("/") ? src.slice(0, 200) : null;
  return { email, role, source_page };
}

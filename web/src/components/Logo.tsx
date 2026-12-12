import { Link } from "react-router-dom";

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="logo">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="9" fill="var(--accent)" />
        <path d="M16 6.5c-3.6 0-6 2.7-6 6.2v4.6l-1.8 2.6c-.4.6 0 1.4.8 1.4h14c.8 0 1.2-.8.8-1.4L22 17.3v-4.6c0-3.5-2.4-6.2-6-6.2Z" fill="#fff" />
        <circle cx="16" cy="24.2" r="1.9" fill="#fff" />
      </svg>
      <span>Bellwether</span>
    </Link>
  );
}

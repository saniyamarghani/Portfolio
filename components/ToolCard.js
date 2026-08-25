const icons = {
  meta: (
    <svg viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#1877F2"/><path d="M18.5 14.1h-3v8.4h-3.4v-8.4h-2.1v-3h2.1v-1.8c0-2.1 1-3.8 3.7-3.8h2.6v3h-1.9c-.9 0-1 .4-1 1v1.6h3l-.4 3h-2.6z" fill="#fff"/></svg>
  ),
  google: (
    <svg viewBox="0 0 28 28" fill="none"><path d="M22.3 11.7h-8.6V16h5c-.4 2.3-2.4 3.8-5 3.8-3 0-5.5-2.5-5.5-5.5s2.5-5.5 5.5-5.5c1.4 0 2.6.5 3.5 1.3l3-3C18.6 5.6 16.5 4.7 14 4.7 8.9 4.7 4.7 8.9 4.7 14s4.2 9.3 9.3 9.3c5.4 0 8.9-3.8 8.9-9.1 0-.6-.1-1.2-.2-1.8l-.4-.7z" fill="#4285F4"/><path d="M6.6 9.6l3.5 2.5c.9-2 2.9-3.4 5.2-3.4 1.4 0 2.6.5 3.5 1.3l3-3C20.2 5.6 17.4 4.7 14.3 4.7c-4 0-7.4 2.3-9 5.6l1.3-.7z" fill="#EA4335"/><path d="M14 23.3c2.6 0 4.8-.9 6.4-2.4l-3-2.3c-.9.6-2 1-3.4 1-2.5 0-4.6-1.5-5.4-3.6l-3.5 2.7c1.8 3.4 5.3 5.6 8.9 5.6v-1z" fill="#34A853"/><path d="M4.7 14c0-.8.1-1.6.4-2.3L1.6 9c-.8 1.5-1.3 3.2-1.3 5s.5 3.5 1.3 5l3.5-2.7c-.2-.7-.4-1.5-.4-2.3z" fill="#FBBC05"/></svg>
  ),
  gtm: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#246FDB"/><path d="M8 20V10h2l4 6 4-6h2v10h-2v-7l-4 5.5L10 13v7H8z" fill="#fff"/></svg>
  ),
  ga4: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#E37400"/><rect x="7" y="14" width="4" height="8" rx="1" fill="#fff"/><rect x="12" y="10" width="4" height="12" rx="1" fill="#fff"/><rect x="17" y="6" width="4" height="16" rx="1" fill="#fff"/></svg>
  ),
  powerbi: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#F2C811"/><path d="M9 8h4v12H9V8zm6 4h4v8h-4v-8z" fill="#333"/></svg>
  ),
  excel: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#217346"/><path d="M8 7h12v14H8V7zm2 2v10h8V9h-8zm1 2h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 3h2v2h-2v-2z" fill="#fff"/></svg>
  ),
  wati: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#25D366"/><path d="M14 6C9.6 6 6 9.6 6 14c0 1.4.4 2.8 1 4l-1.2 4.3 4.4-1.1c1.2.6 2.5 1 3.8 1 4.4 0 8-3.6 8-8s-3.6-8-8-8z" fill="#fff"/><path d="M11.5 10.5c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.2.7.3 1.2.4 1.6.3.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3l-1.8-.9c-.3-.1-.5-.1-.7.2l-.9 1.1c-.1.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.9-2.2z" fill="#25D366"/></svg>
  ),
  pabbly: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#6C5CE7"/><path d="M8 10l6 4-6 4V10zm8 0l6 4-6 4V10z" fill="#fff"/></svg>
  ),
  aisensy: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#00B894"/><path d="M14 7l6 3.5v7L14 21l-6-3.5v-7L14 7z" fill="none" stroke="#fff" strokeWidth="1.5"/><circle cx="14" cy="14" r="3" fill="#fff"/></svg>
  ),
  notion: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#1A1A1A"/><path d="M9 8h4v12H9V8z" fill="#fff"/><path d="M15 8h4l-4 12h-1V8z" fill="#fff" opacity=".6"/></svg>
  ),
  canva: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#7B2FF7"/><circle cx="10" cy="14" r="4" fill="#00C4CC"/><circle cx="18" cy="14" r="4" fill="#FF6F61" opacity=".8"/></svg>
  ),
  ai: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#D97706"/><path d="M8 10h12M8 14h8M8 18h10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/></svg>
  ),
  workspace: (
    <svg viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="24" height="24" rx="4" fill="#4285F4"/><circle cx="14" cy="11" r="4" fill="#fff"/><path d="M8 22c0-3.3 2.7-6 6-6s6 2.7 6 6" fill="#fff"/></svg>
  ),
};

export default function ToolCard({ icon, name, sub }) {
  return (
    <div className="tcard">
      {icons[icon]}
      <div>
        <div className="tname">{name}</div>
        <div className="tsub">{sub}</div>
      </div>
    </div>
  );
}

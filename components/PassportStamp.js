export default function PassportStamp({ label = 'VERIFIED', className = '' }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full border-2 border-gold-600 text-gold-700 font-display font-semibold tracking-wide uppercase select-none rotate-[-8deg] ${className}`}
      style={{ boxShadow: 'inset 0 0 0 2px rgba(217,164,65,0.35)' }}
    >
      {label}
    </div>
  );
}

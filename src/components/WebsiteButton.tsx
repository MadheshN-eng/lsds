type WebsiteButtonProps = {
  label: string;
  variant?: 'gold' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  href?: string;
};

export function WebsiteButton({
  label,
  variant = 'gold',
  className = '',
  onClick,
  type = 'button',
  href,
}: WebsiteButtonProps) {
  const baseClasses =
    'group relative overflow-hidden inline-flex items-center justify-between gap-2.5 rounded-[8px] border px-[18px] py-[13px] text-[14px] font-semibold leading-[20px] transition-all duration-250 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b] focus-visible:ring-offset-2';

  const variantClasses =
    variant === 'gold'
      ? 'bg-[#c6a15b] border-[#c6a15b] text-[#101f3b] shadow-[0_6px_20px_-6px_rgba(198,161,91,0.55)] hover:bg-[#d8b775] hover:border-[#f2c94c] hover:shadow-[0_10px_28px_-6px_rgba(242,201,76,0.55)] active:scale-[0.99]'
      : 'bg-transparent border-[var(--border-subtle)] text-[var(--text-primary)] backdrop-blur-sm hover:bg-[#c6a15b]/12 hover:border-[#c6a15b] active:scale-[0.99]';

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10">{label}</span>
      <span
        aria-hidden="true"
        className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        ↗
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${baseClasses} ${variantClasses} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}

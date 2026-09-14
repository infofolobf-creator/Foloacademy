import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'whatsapp';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  id?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  id,
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  fullWidth = false,
  iconLeft,
  iconRight,
  children,
  className = '',
  disabled,
  onClick,
  type = 'button',
  ...rest
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C9A961]/50 disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap cursor-pointer';

  // Size styles ensuring at least 48px touch target for standard buttons
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'min-h-[40px] px-4 py-2 text-xs sm:text-sm gap-2',
    md: 'min-h-[48px] px-6 py-3 text-sm sm:text-base gap-2.5',
    lg: 'min-h-[54px] px-8 py-4 text-base sm:text-lg gap-3 font-semibold'
  };

  // Variant styling matching FOLO Premium Sombre palette
  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-[#C9A961] text-[#050B1F] font-semibold hover:bg-[#D4B876] shadow-lg shadow-[#C9A961]/10 active:scale-[0.99]',
    secondary:
      'border border-[#C9A961]/60 text-[#F5F1E8] hover:bg-[#C9A961]/10 hover:border-[#C9A961] active:scale-[0.99]',
    ghost:
      'text-[#F5F1E8] hover:bg-[#0F1A33] hover:text-[#C9A961] active:scale-[0.99]',
    whatsapp:
      'bg-[#25D366] text-[#050B1F] font-semibold hover:bg-[#20bd5a] shadow-lg shadow-[#25D366]/20 active:scale-[0.99]'
  };

  const widthStyle = fullWidth ? 'w-full' : '';
  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('https://wa.me');
    const safeRel = rel || (isExternal ? 'noopener noreferrer' : undefined);
    const safeTarget = target || (isExternal ? '_blank' : undefined);

    return (
      <a
        id={id}
        href={href}
        target={safeTarget}
        rel={safeRel}
        className={combinedClasses}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {iconLeft && <span className="shrink-0">{iconLeft}</span>}
        <span>{children}</span>
        {iconRight && <span className="shrink-0">{iconRight}</span>}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      className={combinedClasses}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
};

export default Button;

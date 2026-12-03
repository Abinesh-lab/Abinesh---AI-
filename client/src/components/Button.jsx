import { useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Interactive magnetic button/anchor tuned for the dark studio theme.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  href,
  download,
  target,
  rel,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...rest
}) {
  const buttonRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = usePrefersReducedMotion();

  const handleMouseMove = (e) => {
    if (!magnetic || prefersReduced || disabled || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: relX * 0.16, y: relY * 0.22 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variants = {
    primary:
      'bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#8B5CF6] text-white border border-white/15 shadow-[0_12px_32px_-8px_rgba(124,58,237,0.6)] hover:shadow-[0_16px_40px_-8px_rgba(139,92,246,0.75)] hover:brightness-110',
    secondary:
      'bg-white/[0.05] text-[#F8FAFC] border border-white/12 hover:bg-white/[0.09] hover:border-violet-400/40 backdrop-blur-md',
    outline:
      'bg-transparent text-violet-300 border border-violet-500/35 hover:bg-violet-500/12 hover:border-violet-400/60 hover:text-white',
    ghost:
      'bg-transparent text-[#94A3B8] hover:text-white hover:bg-white/[0.06]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs sm:text-sm rounded-lg gap-2',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2.5',
    lg: 'px-6 py-3.5 text-sm sm:text-[15px] rounded-xl gap-2.5',
  };

  const baseClasses =
    'inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080D] disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const combinedClassName = `${baseClasses} ${variants[variant] || variants.primary} ${
    sizes[size] || sizes.md
  } ${className}`;

  const style =
    magnetic && !prefersReduced
      ? {
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }
      : undefined;

  if (href) {
    return (
      <a
        ref={buttonRef}
        href={href}
        download={download}
        target={target}
        rel={rel}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combinedClassName}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </button>
  );
}

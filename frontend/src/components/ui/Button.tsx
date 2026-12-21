import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'm' | 's';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  loading?: boolean;
  tooltip?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-page hover:bg-ink-hover border border-solid border-transparent',
  secondary: 'bg-button-secondary text-ink hover:bg-button-secondary-hover border border-solid border-transparent',
  ghost: 'bg-transparent text-ink hover:bg-hover border border-solid border-transparent',
  danger: 'bg-danger text-page hover:bg-danger-hover border border-solid border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  m: 'h-[40px] px-[var(--space-16)] text-[16px] leading-[24px] font-medium gap-[var(--space-8)]',
  s: 'h-[32px] px-[12px] text-[14px] leading-[20px] font-medium gap-[6px]',
};

/**
 * Wraps any trigger in a Radix Tooltip when tooltip text is provided.
 * Safe for aria-disabled write controls ("Available in the next step") so keyboard users can focus & read it.
 */
export function WithTooltip({
  content,
  children,
}: {
  content?: string;
  children: ReactNode;
}) {
  if (!content) return <>{children}</>;
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          sideOffset={6}
          className="z-50 max-w-[240px] rounded-[var(--radius-ai-label)] bg-ink px-[var(--space-8)] py-[var(--space-4)] font-ui-12 text-page"
        >
          {content}
          <TooltipPrimitive.Arrow className="fill-ink" />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}

/**
 * Exact Figma Button component (Components / Buttons, 14:22).
 * Supports Primary, Secondary, Ghost, Danger × M (40px) / S (32px), Loading keeps width.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'm',
    leadingIcon,
    loading = false,
    disabled = false,
    tooltip,
    className = '',
    type = 'button',
    children,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;
  const disabledClass = disabled ? 'bg-hover text-disabled border-transparent hover:bg-hover cursor-not-allowed' : '';

  const buttonEl = (
    <button
      ref={ref}
      type={type}
      disabled={disabled && !tooltip ? true : undefined}
      aria-disabled={isDisabled ? 'true' : undefined}
      onClick={isDisabled ? (e) => e.preventDefault() : rest.onClick}
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-control font-ui transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        SIZE_CLASSES[size]
      } ${disabled ? disabledClass : VARIANT_CLASSES[variant]} ${className}`}
      {...(isDisabled ? {} : rest)}
    >
      {loading ? (
        <LoaderCircle size={16} strokeWidth={1.5} className="animate-spin" aria-hidden="true" />
      ) : (
        leadingIcon
      )}
      <span className={loading ? 'opacity-0' : undefined}>{children}</span>
    </button>
  );

  return <WithTooltip content={tooltip}>{buttonEl}</WithTooltip>;
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'ghost' | 'secondary';
  size?: ButtonSize;
  tooltip?: string;
  children: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, variant = 'ghost', size = 'm', tooltip, disabled = false, className = '', type = 'button', children, ...rest },
  ref
) {
  const dim = size === 'm' ? 'size-[40px]' : 'size-[32px]';
  const color =
    disabled
      ? 'bg-hover text-disabled cursor-not-allowed'
      : variant === 'secondary'
      ? 'bg-button-secondary text-ink hover:bg-button-secondary-hover'
      : 'bg-transparent text-ink hover:bg-hover';

  const buttonEl = (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      aria-disabled={disabled ? 'true' : undefined}
      onClick={disabled ? (e) => e.preventDefault() : rest.onClick}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-control transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${dim} ${color} ${className}`}
      {...(disabled ? {} : rest)}
    >
      {children}
    </button>
  );

  return <WithTooltip content={tooltip}>{buttonEl}</WithTooltip>;
});


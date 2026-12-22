import { type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as SelectPrimitive from '@radix-ui/react-select';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { Check, ChevronDown, OctagonAlert, Search } from 'lucide-react';

export function FieldWrapper({
  id,
  label,
  required,
  helper,
  error,
  children,
}: {
  id?: string;
  label?: string;
  required?: boolean;
  helper?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-[6px]">
      {label && (
        <label htmlFor={id} className="font-ui text-[16px] font-medium leading-[24px] text-ink">
          {label}
          {required && <span className="ml-[2px] text-danger-text">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="flex items-center gap-[6px] font-ui-14 text-danger-text">
          <OctagonAlert size={16} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="font-ui-14 text-secondary">{helper}</p>
      ) : null}
    </div>
  );
}

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  helper?: string;
  error?: string;
}

export function TextField({ id, label, required, helper, error, className = '', ...rest }: TextFieldProps) {
  return (
    <FieldWrapper id={id} label={label} required={required} helper={helper} error={error}>
      <input
        id={id}
        className={`h-[40px] w-full rounded-control border border-solid bg-page px-[12px] font-ui-16 text-ink placeholder:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:bg-hover disabled:text-disabled ${
          error ? 'border-danger' : 'border-border-input'
        } ${className}`}
        {...rest}
      />
    </FieldWrapper>
  );
}

export interface SearchFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  ariaLabel?: string;
}

export function SearchField({ ariaLabel = 'Search', className = '', ...rest }: SearchFieldProps) {
  return (
    <div className="relative flex w-full items-center">
      <Search
        size={16}
        strokeWidth={1.5}
        aria-hidden="true"
        className="pointer-events-none absolute left-[12px] text-secondary"
      />
      <input
        type="search"
        aria-label={ariaLabel}
        className={`h-[40px] w-full rounded-control border border-solid border-border-input bg-page pl-[36px] pr-[12px] font-ui-14 text-ink placeholder:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
        {...rest}
      />
    </div>
  );
}

export interface TextareaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  required?: boolean;
  helper?: string;
  error?: string;
}

export function TextareaField({ id, label, required, helper, error, className = '', ...rest }: TextareaFieldProps) {
  return (
    <FieldWrapper id={id} label={label} required={required} helper={helper} error={error}>
      <textarea
        id={id}
        className={`min-h-[96px] w-full rounded-control border border-solid bg-page p-[12px] font-ui-16 text-ink placeholder:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:bg-hover disabled:text-disabled ${
          error ? 'border-danger' : 'border-border-input'
        } ${className}`}
        {...rest}
      />
    </FieldWrapper>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export function SelectField({
  label,
  value,
  onValueChange,
  options,
  placeholder = 'Select...',
  disabled = false,
  ariaLabel,
  className = '',
}: {
  label?: string;
  value: string;
  onValueChange: (val: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <FieldWrapper label={label}>
      <SelectPrimitive.Root value={value} onValueChange={onValueChange} disabled={disabled}>
        <SelectPrimitive.Trigger
          aria-label={ariaLabel ?? label}
          className={`flex h-[40px] w-full items-center justify-between gap-[var(--space-8)] rounded-control border border-solid border-border-input bg-page px-[12px] font-ui-14 text-ink transition-colors hover:bg-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:bg-hover disabled:text-disabled ${className}`}
        >
          <SelectPrimitive.Value placeholder={placeholder} />
          <SelectPrimitive.Icon>
            <ChevronDown size={16} strokeWidth={1.5} className="text-secondary" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-card border border-solid border-border bg-page p-[var(--space-4)]"
          >
            <SelectPrimitive.Viewport>
              {options.map((opt) => (
                <SelectPrimitive.Item
                  key={opt.value}
                  value={opt.value}
                  className="flex h-[36px] cursor-pointer select-none items-center justify-between rounded-control px-[var(--space-8)] font-ui-14 text-ink outline-none data-[highlighted]:bg-hover"
                >
                  <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Check size={14} strokeWidth={1.5} className="text-success-text" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </FieldWrapper>
  );
}

export function CheckboxField({
  id,
  label,
  checked,
  onCheckedChange,
  disabled = false,
}: {
  id: string;
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-[var(--space-8)]">
      <CheckboxPrimitive.Root
        id={id}
        checked={checked}
        disabled={disabled}
        onCheckedChange={(v) => onCheckedChange(v === true)}
        className="flex size-[20px] shrink-0 items-center justify-center rounded-[4px] border border-solid border-border-input bg-page text-page focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink data-[state=checked]:border-ink data-[state=checked]:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CheckboxPrimitive.Indicator>
          <Check size={14} strokeWidth={2} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      <label htmlFor={id} className="font-ui-14 text-ink">
        {label}
      </label>
    </div>
  );
}

export function SwitchField({
  id,
  label,
  ariaLabel,
  checked,
  onCheckedChange,
  disabled = false,
}: {
  id: string;
  label: string;
  ariaLabel?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center gap-[var(--space-8)]">
      <SwitchPrimitive.Root
        id={id}
        aria-label={ariaLabel}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
        className="relative inline-flex h-[24px] w-[40px] shrink-0 cursor-pointer items-center rounded-chip border border-solid border-border-input bg-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink data-[state=checked]:border-ink data-[state=checked]:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        <SwitchPrimitive.Thumb className="block size-[18px] translate-x-[2px] rounded-full bg-page transition-transform data-[state=checked]:translate-x-[18px]" />
      </SwitchPrimitive.Root>
      {label && (
        <label htmlFor={id} className="font-ui-14 text-ink">
          {label}
        </label>
      )}
    </div>
  );
}

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: T;
  onChange: (next: T) => void;
  options: { value: T; label: string }[];
  ariaLabel: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex h-[36px] items-center rounded-control border border-solid border-border bg-section p-[2px]"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={`h-[30px] rounded-[6px] px-[12px] font-ui text-[13px] font-medium leading-[18px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink ${
              active ? 'bg-page text-ink border border-solid border-border' : 'text-secondary hover:text-ink'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}


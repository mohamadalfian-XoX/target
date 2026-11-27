import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

const control = (invalid?: boolean) =>
  cn(
    "block w-full rounded-control border bg-surface px-3 text-sm text-ink placeholder:text-muted/70 transition-colors duration-150 ease-soft focus:outline-none focus:ring-2",
    invalid ? "border-danger focus:ring-danger/20" : "border-line hover:border-line-strong focus:border-primary focus:ring-primary/20",
  );

interface FieldProps {
  label: string;
  htmlFor: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

/** Label + kontrol + pesan bantuan/error. Satu kolom, mudah dibaca di mobile. */
export function Field({ label, htmlFor, optional, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline gap-1.5 text-[13px] font-medium text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-muted">Opsional</span>}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };
export const TextInput = forwardRef<HTMLInputElement, InputProps>(function TextInput({ invalid, className, ...rest }, ref) {
  return <input ref={ref} aria-invalid={invalid || undefined} className={cn(control(invalid), "h-10", className)} {...rest} />;
});

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };
export const TextArea = forwardRef<HTMLTextAreaElement, AreaProps>(function TextArea({ invalid, className, ...rest }, ref) {
  return <textarea ref={ref} aria-invalid={invalid || undefined} className={cn(control(invalid), "min-h-[88px] resize-none py-2.5 leading-relaxed", className)} {...rest} />;
});

export const SelectInput = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(function SelectInput({ className, children, ...rest }, ref) {
  return (
    <div className="relative">
      <select ref={ref} className={cn(control(), "h-10 appearance-none pr-9", className)} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.75} aria-hidden />
    </div>
  );
});

/** Label untuk grup kontrol yang bukan satu input (mis. ImageField). */
export function GroupLabel({ children, optional }: { children: ReactNode; optional?: boolean }) {
  return (
    <p className="mb-1.5 flex items-baseline gap-1.5 text-[13px] font-medium text-ink">
      {children}
      {optional && <span className="text-xs font-normal text-muted">Opsional</span>}
    </p>
  );
}

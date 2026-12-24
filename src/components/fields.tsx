import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const controlClass = "h-12 rounded-xl bg-background text-base transition-[border-color,box-shadow] duration-200 md:text-base";

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string | undefined;
  hint?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
}

export function Field({ label, htmlFor, error, hint, className, children }: FieldProps) {
  return (
    <div className={cn("min-w-0 space-y-1.5", className)}>
      <Label htmlFor={htmlFor} className="text-sm font-semibold text-foreground">
        {label}
      </Label>
      {children}
      {hint && !error ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  hint?: string | undefined;
  type?: string;
  inputMode?: "text" | "decimal" | "numeric" | "tel" | "email";
  placeholder?: string;
  autoComplete?: string;
  className?: string | undefined;
}

export function TextField({ id, label, value, onChange, error, hint, type = "text", inputMode, placeholder, autoComplete, className }: TextFieldProps) {
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint} className={className}>
      <Input
        id={id}
        type={type}
        value={value}
        inputMode={inputMode}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(controlClass, error && "border-destructive")}
      />
    </Field>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  placeholder: string;
  error?: string | undefined;
  hint?: string | undefined;
  className?: string | undefined;
}

export function SelectField({ id, label, value, onChange, options, placeholder, error, hint, className }: SelectFieldProps) {
  return (
    <Field label={label} htmlFor={id} error={error} hint={hint} className={className}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          aria-label={label}
          aria-invalid={error ? true : undefined}
          className={cn(controlClass, "w-full", error && "border-destructive")}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="py-2.5 text-base">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

export function PageHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8">
      <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
      {description ? <p className="mt-1.5 text-base text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function DemoBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-warning-foreground/40 bg-warning p-4">
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-warning-foreground">Demo control</p>
      {children}
    </div>
  );
}

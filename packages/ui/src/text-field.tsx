import { useId, type InputHTMLAttributes } from "react";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  /** Visible label, already translated. */
  label: string;
  /** Validation message, already translated. Marks the field invalid when present. */
  error?: string | undefined;
}

export function TextField({ label, error, className, ...rest }: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={["flex flex-col gap-1.5", className].filter(Boolean).join(" ")}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={
          "min-h-11 rounded-md border border-line bg-surface px-3 text-base text-ink " +
          "placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-1 " +
          "focus-visible:outline-brand-700 aria-invalid:border-danger"
        }
        {...rest}
      />
      {error ? (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

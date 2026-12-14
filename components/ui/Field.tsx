import type { FormField } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { fieldClass, fieldLabel } from "@/components/ui/classes";

type Props = {
  id: string;
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  /** a message box of this many lines instead of a one-line field */
  rows?: number;
  min?: number;
  max?: number;
  onChange?: (value: string) => void;
  className?: string;
};

/** One field of a form: its label and the text field, the message box or the list. Every form of the site uses it. */
export const Field = ({ id, name, field, type = "text", autoComplete, required = true, rows, min, max, onChange, className = "" }: Props) => (
  <div className={`min-w-0 ${className}`}>
    <label htmlFor={id} className={fieldLabel}>
      {field.label}
    </label>
    {field.options ? (
      <div className="relative">
        <select id={id} name={name} required={required} defaultValue="" className={`${fieldClass} appearance-none truncate pr-10`}>
          <option value="" disabled>
            {field.placeholder}
          </option>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <Icon name="PiCaretDownBold" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-soft)]" />
      </div>
    ) : rows ? (
      <textarea id={id} name={name} rows={rows} required={required} placeholder={field.placeholder} className={`${fieldClass} h-auto resize-none py-3 leading-[1.5]`} />
    ) : (
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        min={min}
        max={max}
        placeholder={field.placeholder}
        onChange={onChange && ((event) => onChange(event.target.value))}
        className={`${fieldClass} appearance-none`}
      />
    )}
  </div>
);

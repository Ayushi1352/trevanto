import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";

type Props = {
  name: string;
  title: string;
  message: string;
  leaving: boolean;
  onClose: () => void;
  closeLabel: string;
  className?: string;
};

/** Thank-you note shown after a (dummy) request, on pale green; fades out on its own */
export const FormSuccess = ({ name, title, message, leaving, onClose, closeLabel, className = "" }: Props) => {
  // without a name the ", {name}" part is dropped: "Thank you, {name}!" → "Thank you!"
  const heading = fill(name ? title : title.replace(", {name}", ""), { name });

  return (
    <div
      role="status"
      aria-live="polite"
      className={`relative border-l-4 border-[var(--color-good)] bg-[var(--color-good-soft)] py-4 pl-4 pr-12 transition-[opacity,transform] starting:translate-y-2 starting:opacity-0 ${
        // fades in when shown; fades out (duration = FADE_FOR in useFormSubmit) before it is removed
        leaving ? "-translate-y-1.5 opacity-0 duration-[400ms]" : "duration-[450ms]"
      } ${className}`}
    >
      <p className="font-display text-[1.1rem] font-medium text-[var(--color-ink)]">{heading}</p>
      <p className="mt-0.5 text-[0.95rem] leading-[1.5] text-[var(--color-text-soft)]">{message}</p>
      <button type="button" onClick={onClose} aria-label={closeLabel} className="absolute right-2 top-2 grid size-9 place-items-center text-[var(--color-ink)] hover:text-[var(--color-brand)]">
        <Icon name="PiXBold" className="size-4" />
      </button>
    </div>
  );
};

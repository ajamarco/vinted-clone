import type { ReactElement } from "react";

type FieldErrorPopoverProps = {
  id: string;
  message: string;
  isVisible: boolean;
};

// When hidden, the text stays in the page so aria-describedby keeps working.
export const FieldErrorPopover = ({
  id,
  message,
  isVisible,
}: FieldErrorPopoverProps): ReactElement => {
  return (
    <div
      id={id}
      data-state={isVisible ? "visible" : "hidden"}
      className="data-[state=visible]:animate-field-error-in pointer-events-none absolute right-0 bottom-full left-24 z-10 mb-2.5 flex translate-y-0 opacity-100 transition-[opacity,translate] duration-150 ease-out data-[state=hidden]:translate-y-1 data-[state=hidden]:opacity-0 motion-reduce:animate-none motion-reduce:transition-none"
    >
      <p className="border-error bg-surface text-error shadow-card relative w-fit rounded-md border px-3 py-1.5 text-sm">
        {message}
        <span
          aria-hidden="true"
          className="border-error bg-surface absolute top-full left-6 size-2.5 -translate-y-1/2 rotate-45 border-r border-b"
        />
      </p>
    </div>
  );
};

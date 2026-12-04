"use client";

// The box for a 6-digit code. Its form is sent as soon as the sixth digit is in, whether it was
// typed, pasted or taken from the phone's suggestion.
import { useEffect, useRef, type ClipboardEvent, type InputHTMLAttributes } from "react";

const LENGTH = 6;

/** The code inside whatever was pasted: "Your code is 482 915, good for 10 minutes" gives 482915. */
function codeIn(text: string) {
  const whole = text.match(/(?<!\d)\d(?:[\s-]?\d){5}(?!\d)/)?.[0];
  return (whole ?? text).replace(/\D/g, "").slice(0, LENGTH);
}

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> & { value: string; onValue: (code: string) => void };

export function CodeInput({ value, onValue, ...rest }: Props) {
  const input = useRef<HTMLInputElement>(null);
  /** The last code sent, so a wrong one is never sent again by itself and doesn't use up tries. */
  const sent = useRef("");

  useEffect(() => {
    if (!value) sent.current = "";
    if (value.length !== LENGTH || value === sent.current) return;
    sent.current = value;
    input.current?.form?.requestSubmit();
  }, [value]);

  // Read the clipboard ourselves: the box's length limit would cut a pasted sentence before we saw it.
  function paste(event: ClipboardEvent<HTMLInputElement>) {
    const code = codeIn(event.clipboardData.getData("text"));
    if (!code) return;
    event.preventDefault();
    onValue(code);
  }

  return (
    <input
      {...rest}
      ref={input}
      name="code"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={LENGTH}
      value={value}
      onChange={(e) => onValue(codeIn(e.target.value))}
      onPaste={paste}
    />
  );
}

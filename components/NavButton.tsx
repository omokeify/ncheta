"use client";

import { useRouter } from "next/navigation";
import type { ButtonHTMLAttributes } from "react";

export function NavButton({ to, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { to: string }) {
  const router = useRouter();
  return <button type="button" {...rest} onClick={() => router.push(to)}>{children}</button>;
}

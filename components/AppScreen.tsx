import type { CSSProperties, ReactNode } from "react";
import { AppNav } from "./AppNav";

type Props = { className: string; background: string; color?: string; nav?: string; style?: CSSProperties; children: ReactNode };

/** One designed phone screen, adapted to any width. */
export function AppScreen({ className, background, color, nav, style, children }: Props) {
  const plain = /^#(fff|ffffff)$/i.test(background);
  const cls = ["screen", className, nav !== undefined && "has-nav", plain && "plain"].filter(Boolean).join(" ");
  return (
    <div className={cls} style={{ "--screen-bg": background, color } as CSSProperties}>
      <div className="screen-col" style={style}>{children}</div>
      {nav !== undefined ? <AppNav active={nav} /> : null}
    </div>
  );
}

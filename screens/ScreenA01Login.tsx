import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { TextField } from "@/components/ds";

// Design: A-01 Staff log in
export default function ScreenA01Login() {
  return (
    <div className="s-a-01 admin" style={{"background": "#F2F4EF", "display": "flex", "position": "relative"} as CSSProperties}>
      <div style={{"width": "100%", "minHeight": "900px", "display": "flex", "flexWrap": "wrap"} as CSSProperties}>
        <div style={{"flex": "1 1 480px", "background": "#243838", "padding": "56px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "color": "#FFFFFF"} as CSSProperties}>
          <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
          <div className="arch" style={{"width": "220px", "height": "300px", "background": "#B2FA63", "position": "relative"} as CSSProperties}>
            <span style={{"position": "absolute", "left": "82px", "top": "90px", "width": "56px", "height": "56px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
          </div>
          <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
            Team console · staff only
          </p>
        </div>
        <div style={{"flex": "1 1 480px", "padding": "56px", "boxSizing": "border-box", "display": "flex", "alignItems": "center", "justifyContent": "center", "background": "#FFFFFF"} as CSSProperties}>
          <form aria-label={"Staff log in"} style={{"width": "100%", "maxWidth": "380px", "display": "flex", "flexDirection": "column", "gap": "18px"} as CSSProperties}>
            <h1 className="h1">
              Log in to the team console
            </h1>
            <p className="p">
              Use your own work email. We’ll send a one-time code. Shared logins aren’t allowed.
            </p>
            <TextField label={"Work email"} type={"email"} placeholder={"you@ncheta.com"} />
            <Link className="cta" href="/admin">
              Send code
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

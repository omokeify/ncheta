import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { AppScreen } from "@/components/AppScreen";
import { Button } from "@/components/ds";

// Design: You're on the list — mobile
export default function ScreenConfirmedMobile() {
  return (
    <AppScreen className="s-confirmedmobile" background="#243838">
      <section style={{"flex": "1", "padding": "24px 16px 32px", "display": "flex", "flexDirection": "column", "gap": "20px", "color": "#FFFFFF"} as CSSProperties}>
        <Logo tone="lime" style={{"width": "112px", "height": "30px"}} />
        <div style={{"display": "flex", "gap": "12px", "alignItems": "flex-end", "marginTop": "8px"} as CSSProperties}>
          <div aria-hidden={"true"} style={{"position": "relative", "width": "104px", "height": "140px", "borderRadius": "999px 999px 0 0", "background": "#B2FA63"} as CSSProperties}>
            <div style={{"position": "absolute", "left": "37px", "top": "44px", "width": "30px", "height": "30px", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
          </div>
          <div aria-hidden={"true"} style={{"width": "64px", "height": "84px", "background": "#B2A1FF"} as CSSProperties} />
        </div>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          Waitlist · confirmed
        </p>
        <h1 style={{"margin": "0", "fontSize": "44px", "lineHeight": "44px", "fontWeight": "700", "letterSpacing": "-0.035em", "color": "#B2FA63"} as CSSProperties}>
          You’re on the list, Adaeze.
        </h1>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#C3CCC6"} as CSSProperties}>
          We’ve sent a confirmation to adaeze@example.com. We’ll WhatsApp you the day Ncheta opens in your city.
        </p>
      </section>
      <section style={{"background": "#FFFFFF", "borderRadius": "16px 16px 0 0", "padding": "24px 16px 28px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <h2 style={{"margin": "0", "fontSize": "20px", "lineHeight": "26px", "fontWeight": "700"} as CSSProperties}>
          Know someone with a big day coming?
        </h2>
        <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
          Share Ncheta with a friend planning a wedding, a naming ceremony or a graduation.
        </p>
        <Button variant={"primary"} size={"lg"} full={true}>
          Share on WhatsApp
        </Button>
        <Button variant={"secondary"} size={"lg"} full={true}>
          Copy invite link
        </Button>
        <Link href="/" style={{"alignSelf": "center", "fontSize": "15px", "fontWeight": "700", "textUnderlineOffset": "4px", "padding": "8px"} as CSSProperties}>
          Back to homepage
        </Link>
      </section>
    </AppScreen>
  );
}

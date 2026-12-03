"use client";

import { useState } from "react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { NavButton } from "@/components/NavButton";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Button, PhotoTile, BookId } from "@/components/ds";

// Design: Homepage — mobile
export default function ScreenHomeMobile() {
  const [tab, setTab] = useState(1);
  return (
    <div className="s-homemobile site" style={{"background": "#FFFFFF", "color": "#000000"} as CSSProperties}>
      <header style={{"padding": "16px", "display": "flex", "alignItems": "center", "justifyContent": "space-between"} as CSSProperties}>
        <Logo tone="ink" style={{"width": "120px", "height": "32px"}} />
        <NavButton to="/menu" type={"button"} aria-label={"Open menu"} style={{"width": "44px", "height": "44px", "border": "1.5px solid #000", "borderRadius": "8px", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
          <svg width={"20"} height={"20"} viewBox={"0 0 24 24"} fill={"none"} stroke={"#000"} strokeWidth={"2"} aria-hidden={"true"}>
            <path d={"M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </NavButton>
      </header>
      <section style={{"padding": "24px 16px 40px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "18px", "textAlign": "center"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          Igbo for memory, remembrance
        </p>
        <h1 style={{"margin": "0", "fontSize": "44px", "lineHeight": "0.98", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
          Your photos, made into books you can hold.
        </h1>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
          Upload from your phone, design in minutes, and get a printed book delivered, with a safe copy for one-tap reprints.
        </p>
        <div style={{"width": "100%"} as CSSProperties}>
          <Button variant={"primary"} size={"lg"} full={true} href="/waitlist">
            Join the waitlist
          </Button>
        </div>
        <div style={{"width": "100%", "marginTop": "8px", "padding": "36px 0 40px", "borderRadius": "20px", "background": "#E3DDFF", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "20px"} as CSSProperties}>
          <div className="fb-stage" role={"img"} aria-label={"An Ncheta photo book turning its pages"}>
            <div className="fb" style={{"--fbw": "340px", "--fbh": "214px", "--fbp": "10px", "--fbg": "6px", "--fbc": "8px"} as CSSProperties}>
              <div className="fb-pg fb-l">
                <div className="fb-ph" style={{"background": "#FF7833"} as CSSProperties} />
                <div style={{"display": "flex", "gap": "6px", "height": "38%"} as CSSProperties}>
                  <div className="fb-ph" style={{"background": "#E3DDFF"} as CSSProperties} />
                  <div className="fb-ph" style={{"background": "#243838"} as CSSProperties} />
                </div>
                <p className="fb-cap">
                  {"Ada & Emeka · Enugu"}
                </p>
              </div>
              <div className="fb-pg fb-r">
                <div style={{"display": "flex", "gap": "6px", "flex": "1"} as CSSProperties}>
                  <div className="fb-ph" style={{"background": "#B2FA63"} as CSSProperties} />
                  <div className="fb-ph" style={{"background": "#FFD3BC"} as CSSProperties} />
                </div>
                <div className="fb-ph" style={{"background": "#B2A1FF"} as CSSProperties} />
                <p className="fb-cap">
                  The reception · 14.02.2027
                </p>
              </div>
              <div className="fb-leaf">
                <div className="fb-pg fb-r">
                  <div style={{"flex": "1", "borderRadius": "999px 999px 0 0", "background": "#B2A1FF", "position": "relative"} as CSSProperties}>
                    <span style={{"position": "absolute", "left": "50%", "top": "34%", "width": "18%", "aspectRatio": "1", "marginLeft": "-9%", "borderRadius": "50%", "background": "#FF7833"} as CSSProperties} />
                  </div>
                  <p className="fb-cap">
                    The traditional wedding
                  </p>
                </div>
                <div className="fb-pg fb-l fb-back">
                  <div style={{"display": "flex", "gap": "6px", "flex": "1"} as CSSProperties}>
                    <div className="fb-ph" style={{"background": "#FFD3BC"} as CSSProperties} />
                    <div className="fb-ph" style={{"background": "#B2FA63"} as CSSProperties} />
                  </div>
                  <div className="fb-ph" style={{"background": "#243838", "flex": "0.6"} as CSSProperties} />
                  <p className="fb-cap">
                    Family, all of us
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
            Your photos, turned into a real book
          </p>
        </div>
      </section>
      <section aria-label={"What you can make"} style={{"padding": "0 0 48px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
        <div role={"tablist"} aria-label={"Ncheta products"} style={{"display": "flex", "gap": "6px", "padding": "0 16px", "overflowX": "auto"} as CSSProperties}>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 1} onClick={() => setTab(1)} style={{...(tab === 1 ? { background: "#243838", color: "#B2FA63" } : { background: "#F2F4EF", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#FF7833"} as CSSProperties} />
            Photo books
          </button>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 2} onClick={() => setTab(2)} style={{...(tab === 2 ? { background: "#243838", color: "#B2FA63" } : { background: "#F2F4EF", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#B2A1FF"} as CSSProperties} />
            Memory Cards
          </button>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 3} onClick={() => setTab(3)} style={{...(tab === 3 ? { background: "#243838", color: "#B2FA63" } : { background: "#F2F4EF", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#B2FA63"} as CSSProperties} />
            Family albums
          </button>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 4} onClick={() => setTab(4)} style={{...(tab === 4 ? { background: "#243838", color: "#B2FA63" } : { background: "#F2F4EF", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#243838"} as CSSProperties} />
            Reprint
          </button>
        </div>
        <div style={{"padding": "0 16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
          {tab === 1 && (
            <>
              <div className="card" style={{"background": "#B2A1FF", "height": "300px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Pick your photos. We design the book.
                  </h3>
                  <a className="pill" href="#" data-todo>
                    See how it works
                  </a>
                </div>
                <div style={{"position": "absolute", "left": "20px", "right": "20px", "bottom": "-16px", "height": "130px", "background": "#FFFFFF", "borderRadius": "10px", "boxShadow": "0 16px 32px rgba(36,56,56,.25)", "padding": "12px", "display": "flex", "gap": "8px"} as CSSProperties}>
                  <div style={{"flex": "1", "background": "#FFD3BC"} as CSSProperties} />
                  <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
                    <div style={{"flex": "1", "background": "#E5FDCB", "outline": "3px solid #243838", "outlineOffset": "-3px"} as CSSProperties} />
                    <div style={{"flex": "1", "background": "#E3DDFF"} as CSSProperties} />
                  </div>
                </div>
                <div className="tag" style={{"right": "24px", "top": "150px", "background": "#B2FA63"} as CSSProperties}>
                  <svg width={"12"} height={"12"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Adaeze
                </div>
              </div>
              <div className="card" style={{"background": "#FF7833", "height": "220px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    We warn you before a blurry print.
                  </h3>
                </div>
                <div style={{"position": "absolute", "left": "20px", "bottom": "20px", "display": "flex", "gap": "10px"} as CSSProperties}>
                  <PhotoTile tint={"#FFD3BC"} size={110} lowQuality={true} />
                  <PhotoTile tint={"#FFFFFF"} size={110} selectable={true} selected={true} />
                </div>
              </div>
            </>
          )}
          {tab === 2 && (
            <>
              <div className="card" style={{"background": "#FF7833", "height": "320px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    A birthday card that talks.
                  </h3>
                  <Link className="pill" href="/cards">
                    Explore Memory Cards
                  </Link>
                </div>
                <div style={{"position": "absolute", "left": "50%", "marginLeft": "-110px", "bottom": "-30px", "width": "220px", "height": "200px", "background": "#FFFFFF", "borderRadius": "18px", "padding": "12px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
                  <div style={{"height": "100px", "borderRadius": "999px 999px 0 0", "background": "#B2A1FF"} as CSSProperties} />
                  <p style={{"margin": "0", "fontSize": "17px", "fontWeight": "700"} as CSSProperties}>
                    Happy 70th, Mama!
                  </p>
                  <p className="mono" style={{"margin": "0"} as CSSProperties}>
                    ▶ 0:42 voice note
                  </p>
                </div>
              </div>
              <div className="card" style={{"background": "#B2A1FF", "height": "180px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Send as a QR code or link. No app needed.
                  </h3>
                  <span className="pill">
                    ncheta.com/c/[link]
                  </span>
                </div>
              </div>
            </>
          )}
          {tab === 3 && (
            <>
              <div className="card" style={{"background": "#B2FA63", "height": "300px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Everyone adds their photos to one album.
                  </h3>
                  <Link className="pill" href="/albums/invite">
                    Family albums
                  </Link>
                </div>
                <div style={{"position": "absolute", "left": "20px", "right": "20px", "bottom": "20px", "display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "8px"} as CSSProperties}>
                  <div className="ph" style={{"background": "#FFD3BC"} as CSSProperties} />
                  <div className="ph" style={{"background": "#B2A1FF"} as CSSProperties} />
                  <div className="ph" style={{"background": "#243838"} as CSSProperties} />
                </div>
                <div className="tag" style={{"left": "24px", "top": "150px", "background": "#FF7833"} as CSSProperties}>
                  <svg width={"12"} height={"12"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Mama Nkechi
                </div>
                <div className="tag" style={{"right": "24px", "top": "172px", "background": "#B2A1FF"} as CSSProperties}>
                  <svg width={"12"} height={"12"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Uncle Emeka
                </div>
              </div>
            </>
          )}
          {tab === 4 && (
            <>
              <div className="card" style={{"background": "#B2A1FF", "height": "300px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Lost the book? Scan it and reprint.
                  </h3>
                </div>
                <div style={{"position": "absolute", "left": "20px", "right": "20px", "bottom": "20px", "background": "#243838", "borderRadius": "12px", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                  <BookId id={"NC-7K2M-Q9XD"} meta={"Printed 14 Feb 2027"} copyable={false} />
                  <Button variant={"lime"} full={true} href="/order">
                    Reprint this book
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      <section aria-label={"Templates"} style={{"padding": "0 0 48px", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
        <div style={{"padding": "0 16px"} as CSSProperties}>
          <p className="mono" style={{"margin": "0 0 8px", "color": "#3D4A4A"} as CSSProperties}>
            Start from a template
          </p>
          <h2 style={{"margin": "0", "fontSize": "30px", "lineHeight": "32px", "fontWeight": "700", "letterSpacing": "-0.025em"} as CSSProperties}>
            A book for every big day.
          </h2>
        </div>
        <div style={{"display": "flex", "gap": "12px", "overflowX": "auto", "padding": "0 16px 4px"} as CSSProperties}>
          <div className="cover" style={{"background": "#FF7833"} as CSSProperties}>
            <p className="mono">
              Wedding
            </p>
            <span className="carch" style={{"background": "#FFFFFF"} as CSSProperties} />
            <h3>
              {"Ada & Emeka"}
            </h3>
          </div>
          <div className="cover" style={{"background": "#B2A1FF"} as CSSProperties}>
            <p className="mono">
              Naming
            </p>
            <span className="carch" style={{"background": "#FFFFFF"} as CSSProperties} />
            <h3>
              Welcome, Chiamaka
            </h3>
          </div>
          <div className="cover" style={{"background": "#B2FA63"} as CSSProperties}>
            <p className="mono">
              Graduation
            </p>
            <span className="carch" style={{"background": "#243838"} as CSSProperties} />
            <h3>
              Class of 2026
            </h3>
          </div>
          <div className="cover" style={{"background": "#243838", "color": "#B2FA63"} as CSSProperties}>
            <p className="mono" style={{"color": "#C3CCC6"} as CSSProperties}>
              Birthday
            </p>
            <span className="carch" style={{"background": "#FF7833"} as CSSProperties} />
            <h3>
              Mama at 70
            </h3>
          </div>
        </div>
      </section>
      <section style={{"background": "#243838", "color": "#FFFFFF", "padding": "56px 16px", "display": "flex", "flexDirection": "column", "gap": "14px"} as CSSProperties}>
        <p style={{"margin": "0", "fontSize": "80px", "lineHeight": "0.9", "fontWeight": "700", "letterSpacing": "-0.05em", "color": "#B2FA63"} as CSSProperties}>
          ncheta
        </p>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          Noun · Igbo
        </p>
        <p style={{"margin": "0", "fontSize": "26px", "lineHeight": "32px", "fontWeight": "700"} as CSSProperties}>
          Memory, remembrance.
        </p>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#C3CCC6"} as CSSProperties}>
          The moments that matter shouldn’t live only on a phone that can break, fill up or get stolen.
        </p>
      </section>
      <section style={{"padding": "56px 16px", "display": "flex", "flexDirection": "column", "gap": "24px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          How it works
        </p>
        <h2 style={{"margin": "0", "fontSize": "34px", "lineHeight": "36px", "fontWeight": "700", "letterSpacing": "-0.025em"} as CSSProperties}>
          From your phone to your hands in three steps.
        </h2>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px", "display": "flex", "gap": "16px", "alignItems": "flex-start"} as CSSProperties}>
          <p style={{"margin": "0", "width": "84px", "fontSize": "64px", "lineHeight": "0.9", "fontWeight": "300", "letterSpacing": "-0.05em", "flex": "none"} as CSSProperties}>
            01
          </p>
          <div>
            <h3 style={{"margin": "0 0 4px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              Upload
            </h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
              Add photos and videos from your gallery. Each saves the moment it uploads.
            </p>
          </div>
        </div>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px", "display": "flex", "gap": "16px", "alignItems": "flex-start"} as CSSProperties}>
          <p style={{"margin": "0", "width": "84px", "fontSize": "64px", "lineHeight": "0.9", "fontWeight": "300", "letterSpacing": "-0.05em", "flex": "none"} as CSSProperties}>
            02
          </p>
          <div>
            <h3 style={{"margin": "0 0 4px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              Design
            </h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
              Pick a template. Ncheta lays out the pages; you swap, crop and caption.
            </p>
          </div>
        </div>
        <div style={{"borderTop": "2px solid #000", "paddingTop": "12px", "display": "flex", "gap": "16px", "alignItems": "flex-start"} as CSSProperties}>
          <p style={{"margin": "0", "width": "84px", "fontSize": "64px", "lineHeight": "0.9", "fontWeight": "300", "letterSpacing": "-0.05em", "flex": "none"} as CSSProperties}>
            03
          </p>
          <div>
            <h3 style={{"margin": "0 0 4px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              Hold it forever
            </h3>
            <p style={{"margin": "0", "fontSize": "15px", "lineHeight": "22px", "color": "#3D4A4A"} as CSSProperties}>
              Pay in naira. We print, deliver, and keep your design safe for reprints.
            </p>
          </div>
        </div>
      </section>
      <section style={{"padding": "48px 16px", "display": "flex", "flexDirection": "column", "gap": "20px"} as CSSProperties}>
        <h2 style={{"margin": "0", "textAlign": "center", "fontSize": "34px", "lineHeight": "36px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Every memory. One safe place.
        </h2>
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "10px"} as CSSProperties}>
          <div className="tool" style={{"background": "#E5FDCB"} as CSSProperties}>
            <h3>
              Auto-save uploads
            </h3>
            <p>
              Every photo saves as it uploads.
            </p>
          </div>
          <div className="tool" style={{"background": "#E3DDFF"} as CSSProperties}>
            <h3>
              Book designer
            </h3>
            <p>
              Templates that fill themselves.
            </p>
          </div>
          <div className="tool" style={{"background": "#FFD3BC"} as CSSProperties}>
            <h3>
              QR reprint
            </h3>
            <p>
              Reprint without redesigning.
            </p>
          </div>
          <div className="tool" style={{"background": "#FFD3BC"} as CSSProperties}>
            <h3>
              Memory Cards
            </h3>
            <p>
              Photos, video and voice notes.
            </p>
          </div>
          <div className="tool" style={{"background": "#E5FDCB"} as CSSProperties}>
            <h3>
              Family albums
            </h3>
            <p>
              Invite family by link.
            </p>
          </div>
          <div className="tool" style={{"background": "#E3DDFF"} as CSSProperties}>
            <h3>
              WhatsApp updates
            </h3>
            <p>
              Order news where you are.
            </p>
          </div>
        </div>
      </section>
      <section style={{"background": "#F2F4EF", "padding": "56px 16px", "display": "flex", "flexDirection": "column", "gap": "18px"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          Join the waitlist
        </p>
        <h2 style={{"margin": "0", "fontSize": "38px", "lineHeight": "40px", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
          Be first to make your book.
        </h2>
        <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
          We’ll tell you the day Ncheta opens in your city. Joining is free.
        </p>
        <WaitlistForm />
      </section>
      <section style={{"padding": "56px 16px", "display": "flex", "flexDirection": "column", "gap": "0"} as CSSProperties}>
        <p className="mono" style={{"margin": "0 0 12px", "color": "#3D4A4A"} as CSSProperties}>
          FAQs
        </p>
        <h2 style={{"margin": "0 0 24px", "fontSize": "34px", "lineHeight": "36px", "fontWeight": "700", "letterSpacing": "-0.025em"} as CSSProperties}>
          Questions, answered.
        </h2>
        <div style={{"borderTop": "2px solid #000", "padding": "16px 0", "display": "flex", "justifyContent": "space-between", "gap": "12px"} as CSSProperties}>
          <h3 style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            How much will a book cost?
          </h3>
          <span aria-hidden={"true"} style={{"fontSize": "24px", "lineHeight": "1"} as CSSProperties}>
            +
          </span>
        </div>
        <div style={{"borderTop": "2px solid #000", "padding": "16px 0", "display": "flex", "justifyContent": "space-between", "gap": "12px"} as CSSProperties}>
          <h3 style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Where do you deliver?
          </h3>
          <span aria-hidden={"true"} style={{"fontSize": "24px", "lineHeight": "1"} as CSSProperties}>
            +
          </span>
        </div>
        <div style={{"borderTop": "2px solid #000", "padding": "16px 0", "display": "flex", "justifyContent": "space-between", "gap": "12px"} as CSSProperties}>
          <h3 style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Are my photos private?
          </h3>
          <span aria-hidden={"true"} style={{"fontSize": "24px", "lineHeight": "1"} as CSSProperties}>
            +
          </span>
        </div>
        <div style={{"borderTop": "2px solid #000", "borderBottom": "2px solid #000", "padding": "16px 0", "display": "flex", "justifyContent": "space-between", "gap": "12px"} as CSSProperties}>
          <h3 style={{"margin": "0", "fontSize": "18px", "fontWeight": "700"} as CSSProperties}>
            Can I order more copies later?
          </h3>
          <span aria-hidden={"true"} style={{"fontSize": "24px", "lineHeight": "1"} as CSSProperties}>
            +
          </span>
        </div>
      </section>
      <section style={{"background": "#B2FA63", "padding": "72px 16px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "24px", "textAlign": "center"} as CSSProperties}>
        <h2 style={{"margin": "0", "fontSize": "48px", "lineHeight": "0.95", "fontWeight": "700", "letterSpacing": "-0.04em"} as CSSProperties}>
          Start your book with Ncheta.
        </h2>
        <div style={{"width": "100%"} as CSSProperties}>
          <Button variant={"primary"} size={"lg"} full={true} href="/waitlist">
            Join the waitlist
          </Button>
        </div>
      </section>
      <footer style={{"background": "#243838", "color": "#FFFFFF", "padding": "48px 16px 32px", "display": "flex", "flexDirection": "column", "gap": "32px"} as CSSProperties}>
        <Logo tone="lime" tagline style={{"width": "240px", "height": "83px"}} />
        <div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "24px"} as CSSProperties}>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              Ncheta
            </p>
            <Link href="/about" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
              About
            </Link>
            <Link href="/faqs" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
              FAQs
            </Link>
            <Link href="/contact" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
              Contact
            </Link>
          </div>
          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              Legal
            </p>
            <Link href="/privacy" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
              Privacy notice
            </Link>
            <Link href="/terms" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
              Terms
            </Link>
          </div>
        </div>
        <a href="#" data-todo style={{"color": "#B2FA63", "fontWeight": "700", "textDecoration": "none"} as CSSProperties}>
          WhatsApp us
        </a>
        <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
          © 2026 Ncheta · Memory, kept.
        </p>
      </footer>
    </div>
  );
}

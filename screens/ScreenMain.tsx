"use client";

import { useState } from "react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Button, StatusChip, PhotoTile, BookId } from "@/components/ds";

// Design: Homepage — desktop
export default function ScreenMain() {
  const [tab, setTab] = useState(1);
  return (
    <div className="s-main site" style={{"background": "#FFFFFF", "color": "#000000"} as CSSProperties}>
      <header style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "24px clamp(16px, 4vw, 32px)", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "24px", "flexWrap": "wrap"} as CSSProperties}>
        <a href="#top" aria-label={"Ncheta home"} style={{"display": "flex"} as CSSProperties}>
          <Logo tone="ink" style={{"width": "150px", "height": "40px"}} />
        </a>
        <nav aria-label={"Main"} style={{"display": "flex", "alignItems": "center", "gap": "32px", "flexWrap": "wrap"} as CSSProperties}>
          <a href="#how" style={{"fontSize": "15px", "fontWeight": "600", "textDecoration": "none"} as CSSProperties}>
            How it works
          </a>
          <a href="#reprint" style={{"fontSize": "15px", "fontWeight": "600", "textDecoration": "none"} as CSSProperties}>
            Reprint promise
          </a>
          <a href="#faq" style={{"fontSize": "15px", "fontWeight": "600", "textDecoration": "none"} as CSSProperties}>
            FAQs
          </a>
          <Button variant={"primary"} href="/waitlist">
            Join the waitlist
          </Button>
        </nav>
      </header>
      <section id={"top"} style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "56px clamp(16px, 4vw, 32px) 40px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "24px", "textAlign": "center"} as CSSProperties}>
        <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
          Ncheta · Igbo for memory, remembrance
        </p>
        <h1 style={{"margin": "0", "maxWidth": "1000px", "fontSize": "clamp(42px, 6.88vw, 88px)", "lineHeight": "0.95", "fontWeight": "700", "letterSpacing": "-0.045em"} as CSSProperties}>
          Your photos, made into books you can hold.
        </h1>
        <p style={{"margin": "0", "maxWidth": "620px", "fontSize": "20px", "lineHeight": "30px", "color": "#3D4A4A"} as CSSProperties}>
          Upload from your phone, design in minutes, and get a printed book delivered. Every book links to a safe digital copy, so it can be printed again with one tap.
        </p>
        <div style={{"display": "flex", "gap": "16px", "alignItems": "center", "flexWrap": "wrap", "justifyContent": "center"} as CSSProperties}>
          <Button variant={"primary"} size={"lg"} href="/waitlist">
            Join the waitlist
          </Button>
          <Button variant={"secondary"} size={"lg"} href="/waitlist">
            See templates
          </Button>
        </div>
        <div style={{"width": "100%", "marginTop": "24px", "padding": "56px 0 64px", "borderRadius": "24px", "background": "#E3DDFF", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "28px"} as CSSProperties}>
          <div className="fb-stage" role={"img"} aria-label={"An Ncheta photo book turning its pages"}>
            <div className="fb" style={{"--fbw": "720px", "--fbh": "440px", "--fbp": "22px", "--fbg": "12px", "--fbc": "11px"} as CSSProperties}>
              <div className="fb-pg fb-l">
                <div className="fb-ph" style={{"background": "#FF7833"} as CSSProperties} />
                <div style={{"display": "flex", "gap": "12px", "height": "38%"} as CSSProperties}>
                  <div className="fb-ph" style={{"background": "#E3DDFF"} as CSSProperties} />
                  <div className="fb-ph" style={{"background": "#243838"} as CSSProperties} />
                </div>
                <p className="fb-cap">
                  {"Ada & Emeka · Enugu"}
                </p>
              </div>
              <div className="fb-pg fb-r">
                <div style={{"display": "flex", "gap": "12px", "flex": "1"} as CSSProperties}>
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
                  <div style={{"display": "flex", "gap": "12px", "flex": "1"} as CSSProperties}>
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
      <section aria-label={"What you can make"} style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "0 clamp(16px, 4vw, 32px) 96px", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "28px"} as CSSProperties}>
        <div role={"tablist"} aria-label={"Ncheta products"} style={{"display": "flex", "gap": "8px", "padding": "6px", "borderRadius": "999px", "background": "#F2F4EF", "flexWrap": "wrap", "justifyContent": "center"} as CSSProperties}>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 1} onClick={() => setTab(1)} style={{...(tab === 1 ? { background: "#243838", color: "#B2FA63" } : { background: "transparent", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#FF7833"} as CSSProperties} />
            Photo books
          </button>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 2} onClick={() => setTab(2)} style={{...(tab === 2 ? { background: "#243838", color: "#B2FA63" } : { background: "transparent", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#B2A1FF"} as CSSProperties} />
            Memory Cards
          </button>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 3} onClick={() => setTab(3)} style={{...(tab === 3 ? { background: "#243838", color: "#B2FA63" } : { background: "transparent", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#B2FA63"} as CSSProperties} />
            Family albums
          </button>
          <button className="tab" type={"button"} role={"tab"} aria-selected={tab === 4} onClick={() => setTab(4)} style={{...(tab === 4 ? { background: "#243838", color: "#B2FA63" } : { background: "transparent", color: "#000000" })} as CSSProperties}>
            <span className="tdot" style={{"background": "#243838"} as CSSProperties} />
            Reprint
          </button>
        </div>
        {tab === 1 && (
          <>
            <div className="g3" style={{"width": "100%", "display": "grid", "gap": "20px"} as CSSProperties}>
              <div className="card" style={{"gridColumn": "span 2", "background": "#B2A1FF", "height": "440px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Pick your photos.
                    <br />
                    We design the book.
                  </h3>
                  <a className="pill" href="#" data-todo>
                    See how it works
                  </a>
                </div>
                <div style={{"position": "absolute", "left": "40px", "right": "40px", "bottom": "-24px", "height": "270px", "background": "#FFFFFF", "borderRadius": "12px", "boxShadow": "0 24px 48px rgba(36,56,56,.25)", "display": "flex", "padding": "20px", "gap": "16px"} as CSSProperties}>
                  <div className="g2" style={{"flex": "1", "display": "grid", "gap": "10px"} as CSSProperties}>
                    <div style={{"background": "#FFD3BC", "gridRow": "span 2"} as CSSProperties} />
                    <div style={{"background": "#E3DDFF"} as CSSProperties} />
                    <div style={{"background": "#E5FDCB"} as CSSProperties} />
                  </div>
                  <div style={{"width": "1px", "background": "#D9DDD6"} as CSSProperties} />
                  <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "gap": "10px"} as CSSProperties}>
                    <div style={{"flex": "1", "background": "#F2F4EF", "outline": "3px solid #243838", "outlineOffset": "-3px", "position": "relative"} as CSSProperties}>
                      <span className="handle" style={{"left": "-5px", "top": "-5px"} as CSSProperties} />
                      <span className="handle" style={{"right": "-5px", "top": "-5px"} as CSSProperties} />
                      <span className="handle" style={{"left": "-5px", "bottom": "-5px"} as CSSProperties} />
                      <span className="handle" style={{"right": "-5px", "bottom": "-5px"} as CSSProperties} />
                    </div>
                    <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
                      {"Ada & Emeka · 14.02.2027"}
                    </p>
                  </div>
                </div>
                <div className="toolbar" style={{"left": "50%", "top": "152px"} as CSSProperties}>
                  <span>
                    Swap
                  </span>
                  <span>
                    Crop
                  </span>
                  <span style={{"background": "#243838", "color": "#B2FA63"} as CSSProperties}>
                    Caption
                  </span>
                  <span>
                    Layout
                  </span>
                </div>
                <div className="tag" style={{"left": "70%", "top": "222px", "background": "#B2FA63"} as CSSProperties}>
                  <svg width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Adaeze
                </div>
              </div>
              <div className="card" style={{"background": "#FF7833", "height": "440px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    We warn you before a blurry print.
                  </h3>
                  <a className="pill" href="#" data-todo>
                    Print quality
                  </a>
                </div>
                <div style={{"position": "absolute", "left": "32px", "bottom": "32px", "display": "flex", "gap": "12px"} as CSSProperties}>
                  <PhotoTile tint={"#FFD3BC"} size={120} lowQuality={true} />
                  <PhotoTile tint={"#FFFFFF"} size={120} selectable={true} selected={true} />
                </div>
              </div>
              <div className="card" style={{"background": "#B2FA63", "height": "300px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Pay in naira. One clear total.
                  </h3>
                </div>
                <div style={{"position": "absolute", "left": "32px", "right": "32px", "bottom": "32px", "background": "#FFFFFF", "borderRadius": "12px", "padding": "16px 20px", "display": "flex", "flexDirection": "column", "gap": "8px"} as CSSProperties}>
                  <div className="row">
                    <span>
                      Book · Hardcover
                    </span>
                    <span className="mono">
                      ₦ [price]
                    </span>
                  </div>
                  <div className="row">
                    <span>
                      Delivery · Enugu
                    </span>
                    <span className="mono">
                      ₦ [price]
                    </span>
                  </div>
                  <div className="row" style={{"borderTop": "1.5px solid #000", "paddingTop": "8px", "fontWeight": "700"} as CSSProperties}>
                    <span>
                      Total
                    </span>
                    <span className="mono" style={{"fontWeight": "700"} as CSSProperties}>
                      ₦ [total]
                    </span>
                  </div>
                </div>
              </div>
              <div className="card" style={{"gridColumn": "span 2", "background": "#243838", "height": "300px", "color": "#FFFFFF"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch" style={{"color": "#B2FA63"} as CSSProperties}>
                    Three sizes. Soft or hardcover.
                  </h3>
                  <a className="pill" href="#" data-todo style={{"background": "#B2FA63"} as CSSProperties}>
                    Compare sizes
                  </a>
                </div>
                <div style={{"position": "absolute", "right": "40px", "bottom": "32px", "display": "flex", "gap": "28px", "alignItems": "flex-end"} as CSSProperties}>
                  <div className="book" style={{"width": "96px", "height": "96px", "background": "#B2A1FF"} as CSSProperties}>
                    <span className="mono">
                      20×20
                    </span>
                  </div>
                  <div className="book" style={{"width": "150px", "height": "112px", "background": "#FF7833"} as CSSProperties}>
                    <span className="mono">
                      28×21
                    </span>
                  </div>
                  <div className="book" style={{"width": "150px", "height": "150px", "background": "#B2FA63"} as CSSProperties}>
                    <span className="mono">
                      30×30
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {tab === 2 && (
          <>
            <div className="g3" style={{"width": "100%", "display": "grid", "gap": "20px"} as CSSProperties}>
              <div className="card" style={{"gridColumn": "span 2", "background": "#FF7833", "height": "460px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    A birthday card that talks.
                  </h3>
                  <Link className="pill" href="/cards">
                    Explore Memory Cards
                  </Link>
                </div>
                <div style={{"position": "absolute", "left": "50%", "marginLeft": "-150px", "bottom": "-40px", "width": "300px", "height": "330px", "background": "#FFFFFF", "borderRadius": "24px", "boxShadow": "0 24px 48px rgba(36,56,56,.25)", "padding": "16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                  <div style={{"height": "150px", "borderRadius": "999px 999px 0 0", "background": "#B2A1FF", "position": "relative"} as CSSProperties}>
                    <span style={{"position": "absolute", "left": "50%", "top": "50%", "margin": "-24px 0 0 -24px", "width": "48px", "height": "48px", "borderRadius": "50%", "background": "#000", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                      <svg width={"18"} height={"18"} viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M8 5v14l11-7z"} fill={"#B2FA63"} />
                      </svg>
                    </span>
                  </div>
                  <p style={{"margin": "0", "fontSize": "22px", "fontWeight": "700", "letterSpacing": "-0.02em"} as CSSProperties}>
                    Happy 70th, Mama!
                  </p>
                  <div aria-hidden={"true"} style={{"display": "flex", "alignItems": "center", "gap": "4px", "height": "28px"} as CSSProperties}>
                    <span className="wave" style={{"height": "10px"} as CSSProperties} />
                    <span className="wave" style={{"height": "22px"} as CSSProperties} />
                    <span className="wave" style={{"height": "14px"} as CSSProperties} />
                    <span className="wave" style={{"height": "26px"} as CSSProperties} />
                    <span className="wave" style={{"height": "12px"} as CSSProperties} />
                    <span className="wave" style={{"height": "20px"} as CSSProperties} />
                    <span className="wave" style={{"height": "8px"} as CSSProperties} />
                    <span className="wave" style={{"height": "18px"} as CSSProperties} />
                    <span className="mono" style={{"marginLeft": "8px"} as CSSProperties}>
                      0:42 voice note
                    </span>
                  </div>
                </div>
                <div className="tag" style={{"left": "66%", "top": "180px", "background": "#B2A1FF"} as CSSProperties}>
                  <svg width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Chidi
                </div>
              </div>
              <div className="card" style={{"background": "#B2A1FF", "height": "460px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Send it as a QR code or a link. No app needed.
                  </h3>
                </div>
                <div style={{"position": "absolute", "left": "32px", "bottom": "32px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                  <div aria-hidden={"true"} style={{"width": "132px", "height": "132px", "background": "#FFFFFF", "borderRadius": "12px", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                    <span className="mono">
                      QR
                    </span>
                  </div>
                  <span className="pill" style={{"background": "#FFFFFF"} as CSSProperties}>
                    ncheta.com/c/[link]
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
        {tab === 3 && (
          <>
            <div className="g3" style={{"width": "100%", "display": "grid", "gap": "20px"} as CSSProperties}>
              <div className="card" style={{"gridColumn": "span 2", "background": "#B2FA63", "height": "460px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Everyone adds their photos to one album.
                  </h3>
                  <Link className="pill" href="/albums/invite">
                    Family albums
                  </Link>
                </div>
                <div className="g4" style={{"position": "absolute", "left": "40px", "right": "40px", "bottom": "32px", "display": "grid", "gap": "10px"} as CSSProperties}>
                  <div className="ph" style={{"background": "#FFD3BC"} as CSSProperties} />
                  <div className="ph" style={{"background": "#B2A1FF"} as CSSProperties} />
                  <div className="ph" style={{"background": "#FFFFFF"} as CSSProperties} />
                  <div className="ph" style={{"background": "#243838"} as CSSProperties} />
                </div>
                <div className="tag" style={{"left": "14%", "top": "196px", "background": "#FF7833"} as CSSProperties}>
                  <svg width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Mama Nkechi
                </div>
                <div className="tag" style={{"left": "52%", "top": "236px", "background": "#B2A1FF"} as CSSProperties}>
                  <svg width={"14"} height={"14"} viewBox={"0 0 14 14"} aria-hidden={"true"}>
                    <path d={"M1 1l12 5-5 2-2 5z"} fill={"#000"} />
                  </svg>
                  Uncle Emeka
                </div>
              </div>
              <div className="card" style={{"background": "#243838", "height": "460px", "color": "#FFFFFF"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch" style={{"color": "#B2FA63"} as CSSProperties}>
                    Invite by link. They view, or add photos.
                  </h3>
                </div>
                <div style={{"position": "absolute", "left": "32px", "right": "32px", "bottom": "32px", "background": "#FFFFFF", "borderRadius": "12px", "padding": "8px 16px", "color": "#000"} as CSSProperties}>
                  <div className="row" style={{"padding": "10px 0", "borderBottom": "1px solid #D9DDD6"} as CSSProperties}>
                    <span>
                      Can view
                    </span>
                    <span className="radio" />
                  </div>
                  <div className="row" style={{"padding": "10px 0"} as CSSProperties}>
                    <span>
                      Can add photos
                    </span>
                    <span className="radio on" />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {tab === 4 && (
          <>
            <div className="g3" style={{"width": "100%", "display": "grid", "gap": "20px"} as CSSProperties}>
              <div className="card" style={{"gridColumn": "span 2", "background": "#B2A1FF", "height": "460px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Lost the book? Scan it and reprint.
                  </h3>
                  <Link className="pill" href="/returns">
                    The reprint promise
                  </Link>
                </div>
                <div style={{"position": "absolute", "left": "40px", "bottom": "40px", "background": "#243838", "borderRadius": "12px", "padding": "24px", "display": "flex", "gap": "20px", "alignItems": "center"} as CSSProperties}>
                  <div aria-hidden={"true"} style={{"width": "96px", "height": "96px", "background": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center"} as CSSProperties}>
                    <span className="mono">
                      QR
                    </span>
                  </div>
                  <BookId id={"NC-7K2M-Q9XD"} meta={"Printed 14 Feb 2027"} copyable={false} />
                </div>
                <div style={{"position": "absolute", "right": "40px", "bottom": "40px"} as CSSProperties}>
                  <Button variant={"primary"} size={"lg"} href="/order">
                    Reprint this book
                  </Button>
                </div>
              </div>
              <div className="card" style={{"background": "#FF7833", "height": "460px"} as CSSProperties}>
                <div className="ctop">
                  <h3 className="ch">
                    Private by default.
                  </h3>
                </div>
                <p style={{"position": "absolute", "left": "32px", "right": "32px", "bottom": "32px", "margin": "0", "fontSize": "18px", "lineHeight": "26px"} as CSSProperties}>
                  Scanning a lost book shows only its cover. The pages stay locked until the owner logs in.
                </p>
              </div>
            </div>
          </>
        )}
      </section>
      <section aria-label={"Templates"} style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "0 clamp(16px, 4vw, 32px) 96px"} as CSSProperties}>
        <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "marginBottom": "32px", "flexWrap": "wrap"} as CSSProperties}>
          <div>
            <p className="mono" style={{"margin": "0 0 12px", "color": "#3D4A4A"} as CSSProperties}>
              Start from a template
            </p>
            <h2 style={{"margin": "0", "fontSize": "clamp(28px, 3.75vw, 48px)", "lineHeight": "1.04", "fontWeight": "700", "letterSpacing": "-0.025em"} as CSSProperties}>
              A book for every big day.
            </h2>
          </div>
          <div style={{"display": "flex", "gap": "8px"} as CSSProperties}>
            <button className="arrow" data-todo type={"button"} aria-label={"Previous templates"}>
              ‹
            </button>
            <button className="arrow" data-todo type={"button"} aria-label={"Next templates"}>
              ›
            </button>
          </div>
        </div>
        <div style={{"display": "flex", "gap": "16px", "overflowX": "auto", "paddingBottom": "8px"} as CSSProperties}>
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
              Naming ceremony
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
          <div className="cover" style={{"background": "#FFFFFF", "border": "1.5px solid #000"} as CSSProperties}>
            <p className="mono">
              Year book
            </p>
            <span className="carch" style={{"background": "#B2A1FF"} as CSSProperties} />
            <h3>
              Our family, 2026
            </h3>
          </div>
          <div className="cover" style={{"background": "#000000", "color": "#FF7833"} as CSSProperties}>
            <p className="mono" style={{"color": "#C3CCC6"} as CSSProperties}>
              Memory Card
            </p>
            <span className="carch" style={{"background": "#B2FA63"} as CSSProperties} />
            <h3>
              Happy New Month
            </h3>
          </div>
        </div>
      </section>
      <section style={{"background": "#243838", "color": "#FFFFFF"} as CSSProperties}>
        <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "96px clamp(16px, 4vw, 32px)", "display": "flex", "gap": "64px", "alignItems": "center", "flexWrap": "wrap"} as CSSProperties}>
          <p style={{"margin": "0", "flex": "1 1 min(480px, 100%)", "fontSize": "clamp(67px, 10.94vw, 140px)", "lineHeight": "0.9", "fontWeight": "700", "letterSpacing": "-0.05em", "color": "#B2FA63"} as CSSProperties}>
            ncheta
          </p>
          <div style={{"flex": "1 1 min(420px, 100%)", "display": "flex", "flexDirection": "column", "gap": "16px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              Noun · Igbo
            </p>
            <p style={{"margin": "0", "fontSize": "clamp(28px, 2.50vw, 32px)", "lineHeight": "1.19", "fontWeight": "700", "letterSpacing": "-0.02em"} as CSSProperties}>
              Memory, remembrance.
            </p>
            <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "28px", "color": "#C3CCC6"} as CSSProperties}>
              The moments that matter shouldn’t live only on a phone that can break, fill up or get stolen. Ncheta gives them a book to live in, and a home that can’t be lost.
            </p>
          </div>
        </div>
      </section>
      <section id={"how"} style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "96px clamp(16px, 4vw, 32px)"} as CSSProperties}>
        <p className="mono" style={{"margin": "0 0 16px", "color": "#3D4A4A"} as CSSProperties}>
          How it works
        </p>
        <h2 style={{"margin": "0 0 48px", "fontSize": "clamp(28px, 3.75vw, 48px)", "lineHeight": "1.04", "fontWeight": "700", "letterSpacing": "-0.025em"} as CSSProperties}>
          From your phone to your hands in three steps.
        </h2>
        <div className="g3" style={{"display": "grid", "gap": "24px"} as CSSProperties}>
          <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "clamp(58px, 9.38vw, 120px)", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.05em"} as CSSProperties}>
              01
            </p>
            <h3 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
              Upload
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              Add photos and videos from your gallery. Each one saves the moment it uploads.
            </p>
          </div>
          <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "clamp(58px, 9.38vw, 120px)", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.05em"} as CSSProperties}>
              02
            </p>
            <h3 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
              Design
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              Pick a template for the occasion. Ncheta lays out the pages; you swap, crop and caption.
            </p>
          </div>
          <div style={{"borderTop": "2px solid #000", "paddingTop": "16px", "display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
            <p style={{"margin": "0", "fontSize": "clamp(58px, 9.38vw, 120px)", "lineHeight": "1", "fontWeight": "300", "letterSpacing": "-0.05em"} as CSSProperties}>
              03
            </p>
            <h3 style={{"margin": "0", "fontSize": "24px", "fontWeight": "700"} as CSSProperties}>
              Hold it forever
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              Pay in naira. We print and deliver your book, and keep the design safe for reprints.
            </p>
          </div>
        </div>
      </section>
      <section style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "96px clamp(16px, 4vw, 32px)", "display": "flex", "flexDirection": "column", "gap": "40px"} as CSSProperties}>
        <h2 style={{"margin": "0", "textAlign": "center", "fontSize": "clamp(31px, 5.00vw, 64px)", "lineHeight": "1.00", "fontWeight": "700", "letterSpacing": "-0.035em"} as CSSProperties}>
          Every memory. One safe place.
        </h2>
        <div className="g3" style={{"display": "grid", "gap": "16px"} as CSSProperties}>
          <div className="tool" style={{"background": "#E5FDCB"} as CSSProperties}>
            <h3>
              Auto-save uploads
            </h3>
            <p>
              Every photo and video saves the moment it uploads. No save button.
            </p>
          </div>
          <div className="tool" style={{"background": "#E3DDFF"} as CSSProperties}>
            <h3>
              Book designer
            </h3>
            <p>
              Templates that fill themselves. Tap to swap, crop and caption.
            </p>
          </div>
          <div className="tool" style={{"background": "#FFD3BC"} as CSSProperties}>
            <h3>
              QR reprint
            </h3>
            <p>
              Every book links to its digital copy. Reprint without redesigning.
            </p>
          </div>
          <div className="tool" style={{"background": "#FFD3BC"} as CSSProperties}>
            <h3>
              Memory Cards
            </h3>
            <p>
              Photos, videos and voice notes, shared as a QR code or link.
            </p>
          </div>
          <div className="tool" style={{"background": "#E5FDCB"} as CSSProperties}>
            <h3>
              Family albums
            </h3>
            <p>
              Invite family by link to view or add their own photos.
            </p>
          </div>
          <div className="tool" style={{"background": "#E3DDFF"} as CSSProperties}>
            <h3>
              WhatsApp updates
            </h3>
            <p>
              Order and delivery news where you already are.
            </p>
          </div>
        </div>
      </section>
      <section id={"waitlist"} style={{"background": "#F2F4EF"} as CSSProperties}>
        <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "96px clamp(16px, 4vw, 32px)", "display": "flex", "gap": "64px", "flexWrap": "wrap"} as CSSProperties}>
          <div style={{"flex": "1 1 min(440px, 100%)", "display": "flex", "flexDirection": "column", "gap": "20px"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#3D4A4A"} as CSSProperties}>
              Join the waitlist
            </p>
            <h2 style={{"margin": "0", "fontSize": "clamp(28px, 4.38vw, 56px)", "lineHeight": "1.00", "fontWeight": "700", "letterSpacing": "-0.03em"} as CSSProperties}>
              Be first to make your book.
            </h2>
            <p style={{"margin": "0", "fontSize": "18px", "lineHeight": "28px", "color": "#3D4A4A", "maxWidth": "440px"} as CSSProperties}>
              We’ll tell you the day Ncheta opens in your city. Joining is free; there’s nothing to pay now.
            </p>
            <StatusChip tone={"lime"} style={{"alignSelf": "flex-start"}}>
              Free · no payment
            </StatusChip>
          </div>
          <WaitlistForm style={{"flex": "1 1 480px", "background": "#FFFFFF", "border": "1.5px solid #000", "padding": "40px", "display": "flex", "flexDirection": "column", "gap": "20px"}} />
        </div>
      </section>
      <section id={"faq"} style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "96px clamp(16px, 4vw, 32px)"} as CSSProperties}>
        <p className="mono" style={{"margin": "0 0 16px", "color": "#3D4A4A"} as CSSProperties}>
          FAQs
        </p>
        <h2 style={{"margin": "0 0 40px", "fontSize": "clamp(28px, 3.75vw, 48px)", "lineHeight": "1.04", "fontWeight": "700", "letterSpacing": "-0.025em"} as CSSProperties}>
          Questions, answered.
        </h2>
        <div className="g2" style={{"display": "grid", "gap": "0 48px"} as CSSProperties}>
          <div style={{"borderTop": "2px solid #000", "padding": "20px 0 28px"} as CSSProperties}>
            <h3 style={{"margin": "0 0 8px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              How much will a book cost?
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              Prices start from [₦ PRICE], with delivery shown before you pay. You’ll see one total, in naira.
            </p>
          </div>
          <div style={{"borderTop": "2px solid #000", "padding": "20px 0 28px"} as CSSProperties}>
            <h3 style={{"margin": "0 0 8px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              Where do you deliver?
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              We start in Enugu and Lagos, then the rest of Nigeria. Delivery times show at checkout.
            </p>
          </div>
          <div style={{"borderTop": "2px solid #000", "padding": "20px 0 28px"} as CSSProperties}>
            <h3 style={{"margin": "0 0 8px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              Are my photos private?
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              Yes. Your library is private. A book’s QR code shows only its cover until you log in.
            </p>
          </div>
          <div style={{"borderTop": "2px solid #000", "padding": "20px 0 28px"} as CSSProperties}>
            <h3 style={{"margin": "0 0 8px", "fontSize": "20px", "fontWeight": "700"} as CSSProperties}>
              Can I order more copies later?
            </h3>
            <p style={{"margin": "0", "fontSize": "16px", "lineHeight": "24px", "color": "#3D4A4A"} as CSSProperties}>
              Any time. Your design stays saved, so a reprint takes one tap.
            </p>
          </div>
        </div>
      </section>
      <section style={{"background": "#B2FA63"} as CSSProperties}>
        <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "120px clamp(16px, 4vw, 32px)", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "32px", "textAlign": "center"} as CSSProperties}>
          <h2 style={{"margin": "0", "fontSize": "clamp(42px, 6.88vw, 88px)", "lineHeight": "0.95", "fontWeight": "700", "letterSpacing": "-0.045em"} as CSSProperties}>
            Start your book
            <br />
            with Ncheta.
          </h2>
          <Button variant={"primary"} size={"lg"} href="/waitlist">
            Join the waitlist
          </Button>
        </div>
      </section>
      <footer style={{"background": "#243838", "color": "#FFFFFF"} as CSSProperties}>
        <div style={{"maxWidth": "1280px", "margin": "0 auto", "padding": "72px clamp(16px, 4vw, 32px) 40px", "display": "flex", "flexDirection": "column", "gap": "48px"} as CSSProperties}>
          <div style={{"display": "flex", "justifyContent": "space-between", "gap": "48px", "flexWrap": "wrap"} as CSSProperties}>
            <Logo tone="lime" tagline style={{"width": "320px", "height": "110px"}} />
            <div style={{"display": "flex", "gap": "64px", "flexWrap": "wrap"} as CSSProperties}>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                  Ncheta
                </p>
                <Link href="/about" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                  About
                </Link>
                <a href="#faq" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                  FAQs
                </a>
                <Link href="/contact" style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                  Contact
                </Link>
              </div>
              <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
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
              <div style={{"display": "flex", "flexDirection": "column", "gap": "12px"} as CSSProperties}>
                <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
                  Talk to us
                </p>
                <a href="#" data-todo style={{"color": "#B2FA63", "textDecoration": "none", "fontWeight": "700"} as CSSProperties}>
                  WhatsApp us
                </a>
                <a href="#" data-todo style={{"color": "#FFFFFF", "textDecoration": "none"} as CSSProperties}>
                  [hello@ncheta.com]
                </a>
              </div>
            </div>
          </div>
          <div style={{"borderTop": "1px solid #3A5050", "paddingTop": "20px", "display": "flex", "justifyContent": "space-between", "gap": "16px", "flexWrap": "wrap"} as CSSProperties}>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              © 2026 Ncheta · Memory, kept.
            </p>
            <p className="mono" style={{"margin": "0", "color": "#C3CCC6"} as CSSProperties}>
              Made in Nigeria
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

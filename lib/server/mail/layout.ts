// The email design (design file, "Emails" page, E-00): one header and footer around a stack of blocks.
// Tables and inline styles only, because mail apps ignore most other layout. No imports, so it can be
// rendered outside the app.

export type Block =
  | { type: "text"; text: string }
  | { type: "button"; label: string; path: string; after?: string }
  | { type: "code"; code: string; caption?: string }
  | { type: "note"; tone: "warn" | "info" | "good"; text: string }
  | { type: "steps"; steps: [title: string, text: string][] }
  | { type: "cover"; title: string; lines: string[] }
  /** `now` is the step in progress. Leave it past the end when every step is done. */
  | { type: "tracker"; steps: string[]; now: number }
  | { type: "summary"; heading: string; rows: [string, string][]; total: [string, string] }
  | { type: "details"; rows: [string, string][] }
  | { type: "meter"; label: string; percent: number };

export type Email = {
  subject: string;
  /** The line a mail app shows beside the subject. */
  preheader: string;
  numeral?: string;
  eyebrow: string;
  title: string;
  blocks: Block[];
  /** Why this person is getting it, shown in the footer. */
  why: string;
  /** Footer links, as paths on the site. */
  links?: [label: string, path: string][];
};

export type Context = {
  /** The site's address without a trailing slash. Without it there are no links or images. */
  site: string;
  /** Say that replies are read only when there is somewhere for them to go. */
  replies: boolean;
};

const SANS = "'Space Grotesk',Arial,Helvetica,sans-serif";
const MONO = "'Space Mono','Courier New',monospace";
const REPLY = "Reply to this email, a person reads it";

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const mono = (text: string, size: number, extra = "") =>
  `<span class="subtle" style="font-family:${MONO};font-size:${size}px;letter-spacing:.08em;text-transform:uppercase;color:#5B6767;${extra}">${escape(text)}</span>`;

const table = (rows: string, attributes = "", style = "") =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0"${attributes} style="border-collapse:separate;${style}">${rows}</table>`;

const full = ' width="100%"';

/** One full-width row of the card, with the design's side margins. */
const row = (inner: string, top: number, bottom = 0) => `<tr><td class="pad" style="padding:${top}px 32px ${bottom}px;">${inner}</td></tr>`;

const NOTES = {
  warn: { back: "#FFE6D4", edge: "#FF7833" },
  info: { back: "#E3DDFF", edge: "#B2A1FF" },
  good: { back: "#E5FDCB", edge: "#243838" },
};

function dot(done: boolean, now: boolean) {
  const fill = now ? "#FF7833" : done ? "#243838" : "#FFFFFF";
  const edge = now ? "#FF7833" : done ? "#243838" : "#D9DDD6";
  const name = now ? "dot-now" : done ? "dot-done" : "dot-next";
  return `<div class="${name}" style="width:12px;height:12px;border-radius:8px;border:2px solid ${edge};background:${fill};font-size:0;line-height:0;">&nbsp;</div>`;
}

function tracker(steps: string[], now: number) {
  const width = `${Math.floor(100 / steps.length)}%`;
  // A line is dark when the step on its right has been reached or passed.
  const line = (shown: boolean, dark: boolean) =>
    `<td width="50%" style="vertical-align:middle;">${shown ? `<div class="${dark ? "line-done" : "line-next"}" style="height:2px;background:${dark ? "#243838" : "#D9DDD6"};font-size:0;line-height:0;">&nbsp;</div>` : ""}</td>`;
  const cells = steps.map((label, i) => {
    const done = i < now;
    const current = i === now;
    const connector = table(
      `<tr>${line(i > 0, i < now)}<td width="16">${dot(done, current)}</td>${line(i < steps.length - 1, i < now - 1)}</tr>`,
      full,
    );
    const colour = done || current ? "#000000" : "#5B6767";
    return `<td width="${width}" align="center" style="vertical-align:top;">${connector}<p class="${done || current ? "ink" : "subtle"} step" style="margin:8px 0 0;font-family:${SANS};font-size:12px;line-height:15px;font-weight:${current ? 700 : 500};color:${colour};">${escape(label)}</p></td>`;
  }).join("");
  return row(table(`<tr><td style="padding:20px 4px 16px;">${table(`<tr>${cells}</tr>`, full, "table-layout:fixed;")}</td></tr>`, ` class="rule"${full}`, "border:1px solid #D9DDD6;border-radius:12px;"), 28);
}

function html(block: Block, site: string): string {
  switch (block.type) {
    case "text":
      return row(`<p class="muted" style="margin:0;font-family:${SANS};font-size:16px;line-height:25px;color:#3D4A4A;">${escape(block.text).replace(/\n/g, "<br>")}</p>`, 12);

    case "button": {
      if (!site) return "";
      const button = table(
        `<tr><td class="button" bgcolor="#243838" style="background:#243838;border-radius:8px;"><a class="button-text" href="${escape(site + block.path)}" style="display:inline-block;padding:16px 28px;font-family:${SANS};font-size:16px;font-weight:700;color:#B2FA63;text-decoration:none;">${escape(block.label)}</a></td></tr>`,
      );
      const after = block.after ? `<p class="subtle" style="margin:12px 0 0;font-family:${SANS};font-size:14px;color:#5B6767;">${escape(block.after)}</p>` : "";
      return row(button + after, 24, 4);
    }

    case "code": {
      const boxes = [...block.code].map((digit) =>
        `<td style="padding-right:6px;"><div class="digit ink box" style="width:44px;height:60px;line-height:60px;text-align:center;border:1.5px solid #000000;border-radius:8px;font-family:${MONO};font-size:28px;font-weight:700;color:#000000;">${escape(digit)}</div></td>`,
      ).join("");
      const caption = block.caption ? `<p class="subtle" style="margin:12px 0 0;font-family:${SANS};font-size:14px;color:#5B6767;">${escape(block.caption)}</p>` : "";
      return row(table(`<tr>${boxes}</tr>`) + caption, 24);
    }

    case "note": {
      const { back, edge } = NOTES[block.tone];
      return row(table(
        `<tr><td class="note-${block.tone}" bgcolor="${back}" style="padding:16px 18px;background:${back};border-left:4px solid ${edge};border-radius:4px;font-family:${SANS};font-size:15px;line-height:23px;color:#000000;">${escape(block.text).replace(/\n/g, "<br>")}</td></tr>`,
        full,
      ), 24);
    }

    case "steps":
      return row(table(block.steps.map(([title, text], i) =>
        `<tr><td class="rule ink" width="60" style="padding:14px 0;vertical-align:top;border-bottom:1px solid #D9DDD6;font-family:${SANS};font-size:36px;line-height:36px;font-weight:300;color:#000000;">${String(i + 1).padStart(2, "0")}</td><td class="rule" style="padding:14px 0;vertical-align:top;border-bottom:1px solid #D9DDD6;font-family:${SANS};"><p class="ink" style="margin:0;font-size:16px;font-weight:700;color:#000000;">${escape(title)}</p><p class="muted" style="margin:4px 0 0;font-size:14px;line-height:21px;color:#3D4A4A;">${escape(text)}</p></td></tr>`,
      ).join(""), full), 16);

    case "cover": {
      const arch = `<div style="width:44px;height:46px;margin:0 auto;background:#B2FA63;border-radius:22px 22px 0 0;font-size:0;line-height:0;">&nbsp;</div>`;
      const book = table(
        `<tr><td bgcolor="#243838" width="96" height="120" style="width:96px;height:120px;background:#243838;border-radius:3px 8px 8px 3px;vertical-align:bottom;padding-bottom:10px;">${arch}<p style="margin:12px 10px 0;font-family:${SANS};font-size:10px;line-height:12px;font-weight:700;color:#FFFFFF;word-break:break-word;">${escape(block.title.slice(0, 28))}</p></td></tr>`,
      );
      const lines = block.lines.map(escape).join("<br>");
      return row(table(
        `<tr><td class="sunken" bgcolor="#F2F4EF" style="padding:16px;background:#F2F4EF;border-radius:12px;">${table(`<tr><td width="96">${book}</td><td style="padding-left:20px;font-family:${SANS};"><p class="ink" style="margin:0;font-size:18px;font-weight:700;color:#000000;">${escape(block.title)}</p><p class="muted" style="margin:6px 0 0;font-size:14px;line-height:21px;color:#3D4A4A;">${lines}</p></td></tr>`)}</td></tr>`,
        full,
      ), 24);
    }

    case "tracker":
      return tracker(block.steps, block.now);

    case "summary": {
      const rows = block.rows.map(([name, price]) =>
        `<tr><td class="rule muted" style="padding:10px 12px 10px 0;border-bottom:1px solid #D9DDD6;font-family:${SANS};font-size:15px;color:#3D4A4A;">${escape(name)}</td><td class="rule ink" align="right" style="padding:10px 0;border-bottom:1px solid #D9DDD6;font-family:${SANS};font-size:15px;white-space:nowrap;color:#000000;">${escape(price)}</td></tr>`,
      ).join("");
      const total = `<tr><td class="ink" style="padding-top:14px;font-family:${SANS};font-size:18px;font-weight:700;color:#000000;">${escape(block.total[0])}</td><td class="ink" align="right" style="padding-top:14px;font-family:${SANS};font-size:18px;font-weight:700;white-space:nowrap;color:#000000;">${escape(block.total[1])}</td></tr>`;
      return row(mono(block.heading, 11) + table(rows + total, full, "margin-top:8px;"), 24);
    }

    case "details":
      return row(table(block.rows.map(([name, value]) =>
        `<tr><td class="rule subtle" width="140" style="padding:9px 12px 9px 0;vertical-align:top;border-bottom:1px solid #D9DDD6;font-family:${SANS};font-size:15px;color:#5B6767;">${escape(name)}</td><td class="rule ink" style="padding:9px 0;vertical-align:top;border-bottom:1px solid #D9DDD6;font-family:${SANS};font-size:15px;color:#000000;">${escape(value)}</td></tr>`,
      ).join(""), full), 20);

    case "meter": {
      const percent = Math.max(1, Math.min(100, Math.round(block.percent)));
      const head = table(`<tr><td class="muted" style="font-family:${SANS};font-size:14px;color:#3D4A4A;">${escape(block.label)}</td><td class="ink" align="right" style="font-family:${SANS};font-size:14px;font-weight:700;color:#000000;">${percent}%</td></tr>`, full);
      const bar = table(`<tr><td class="sunken" bgcolor="#F2F4EF" style="background:#F2F4EF;border-radius:999px;">${table(`<tr><td bgcolor="#FF7833" height="12" style="height:12px;background:#FF7833;border-radius:999px;font-size:0;line-height:0;">&nbsp;</td></tr>`, ` width="${percent}%"`)}</td></tr>`, full, "margin-top:8px;");
      return row(head + bar, 24);
    }
  }
}

// Phones get narrower margins; dark mode is Forest on black with Lime buttons. The [data-ogsc]
// copies are for Outlook, which renames styles instead of honouring the media query.
const DARK: [selector: string, rules: string][] = [
  [".page", "background:#0F1818"],
  [".card", "background:#243838"],
  [".head", "background:#000000"],
  [".ink", "color:#FFFFFF"],
  [".muted", "color:#D3DBD8"],
  [".subtle", "color:#A9B6B2"],
  [".rule", "border-color:#3E5555"],
  [".box", "border-color:#FFFFFF"],
  [".sunken", "background:#1C2E2E"],
  [".button", "background:#B2FA63"],
  [".button-text", "color:#000000"],
  [".foot", "background:#000000"],
  [".dot-done", "background:#B2FA63;border-color:#B2FA63"],
  [".dot-next", "background:#243838;border-color:#3E5555"],
  [".line-done", "background:#B2FA63"],
  [".line-next", "background:#3E5555"],
  [".note-warn", "background:#4A2F22;color:#FFFFFF"],
  [".note-info", "background:#37335A;color:#FFFFFF"],
  [".note-good", "background:#33492F;color:#FFFFFF"],
];

const important = (rules: string) => rules.split(";").map((r) => `${r} !important`).join(";");

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&family=Space+Mono:wght@400;700&display=swap');
body{margin:0;padding:0;-webkit-text-size-adjust:100%;}
@media (max-width:620px){
.outer{padding:0 !important;}
.pad{padding-left:20px !important;padding-right:20px !important;}
.title{font-size:28px !important;line-height:32px !important;}
.digit{width:36px !important;height:52px !important;line-height:52px !important;font-size:24px !important;}
.step{font-size:10px !important;line-height:13px !important;}
}
@media (prefers-color-scheme:dark){
${DARK.map(([s, r]) => `${s}{${important(r)}}`).join("\n")}
}
${DARK.map(([s, r]) => `[data-ogsc] ${s}{${important(r)}}`).join("\n")}`;

function page(mail: Email, { site, replies }: Context) {
  const logo = site
    ? `<img src="${escape(site)}/email/logo.png" width="112" height="30" alt="Ncheta" style="display:block;border:0;font-family:${SANS};font-size:22px;font-weight:700;color:#B2FA63;">`
    : `<span style="font-family:${SANS};font-size:24px;font-weight:700;letter-spacing:-.04em;color:#B2FA63;">ncheta</span>`;
  const header = `<tr><td class="head pad" bgcolor="#243838" style="padding:22px 32px;background:#243838;">${table(`<tr><td>${logo}</td><td align="right" style="font-family:${MONO};font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#B2FA63;">memory, kept</td></tr>`, full)}</td></tr>`;

  const numeral = mail.numeral ? `<div class="ink" style="margin-bottom:8px;font-family:${SANS};font-size:88px;line-height:80px;font-weight:300;letter-spacing:-.05em;color:#000000;">${escape(mail.numeral)}</div>` : "";
  const hero = row(`${numeral}${mono(mail.eyebrow, 12)}<h1 class="ink title" style="margin:10px 0 0;font-family:${SANS};font-size:32px;line-height:36px;font-weight:700;letter-spacing:-.03em;color:#000000;">${escape(mail.title)}</h1>`, 36, 8);

  const signoff = row(table(`<tr><td class="rule muted" style="padding-top:18px;border-top:1px solid #D9DDD6;font-family:${SANS};font-size:15px;line-height:22px;color:#3D4A4A;">The Ncheta team${replies ? `<br>${mono(REPLY, 10)}` : ""}</td></tr>`, full), 28, 36);

  const link = (label: string, path: string) => `<a href="${escape(site + path)}" style="color:#FFFFFF;">${escape(label)}</a>`;
  const links = site && mail.links?.length ? `<p style="margin:0 0 10px;font-weight:700;">${mail.links.map(([l, p]) => link(l, p)).join(" &middot; ")}</p>` : "";
  const band = site ? `<tr><td style="font-size:0;line-height:0;"><img src="${escape(site)}/email/band.png" width="600" height="28" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>` : "";
  const footer = `<tr><td class="foot" bgcolor="#243838" style="background:#243838;">${table(`${band}<tr><td class="pad" style="padding:20px 32px 28px;font-family:${SANS};font-size:13px;line-height:20px;color:#FFFFFF;">${links}<p style="margin:0;color:#D3DBD8;">${escape(mail.why)}</p><p style="margin:10px 0 0;color:#A9B6B2;">Ncheta &middot; Lagos, Nigeria</p></td></tr>`, full)}</td></tr>`;

  // Keeps a mail app from filling the preview line with the start of the body.
  const filler = "&#8199;&#65279;&#847; ".repeat(40);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escape(mail.subject)}</title>
<style>${STYLE}</style>
</head>
<body class="page" style="margin:0;padding:0;background:#EEF0EA;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escape(mail.preheader)} ${filler}</div>
${table(`<tr><td class="page outer" align="center" bgcolor="#EEF0EA" style="padding:32px 12px;background:#EEF0EA;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
${table(header + hero + mail.blocks.map((block) => html(block, site)).join("") + signoff + footer, ` class="card"${full} bgcolor="#FFFFFF"`, "max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:4px;overflow:hidden;text-align:left;")}
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>`, full)}
</body>
</html>`;
}

function plain(block: Block, site: string): string {
  switch (block.type) {
    case "text": return block.text;
    case "button": return site ? `${block.label}: ${site}${block.path}${block.after ? `\n${block.after}` : ""}` : "";
    case "code": return `${block.code}${block.caption ? `\n${block.caption}` : ""}`;
    case "note": return block.text;
    case "steps": return block.steps.map(([title, text], i) => `${i + 1}. ${title}: ${text}`).join("\n");
    case "cover": return [block.title, ...block.lines].join("\n");
    case "tracker": return block.now < block.steps.length ? `Where it is: ${block.steps[block.now]}` : `${block.steps[block.steps.length - 1]}.`;
    case "summary": return [block.heading, ...block.rows.map(([n, p]) => `- ${n}: ${p}`), `${block.total[0]}: ${block.total[1]}`].join("\n");
    case "details": return block.rows.map(([n, v]) => `${n}: ${v}`).join("\n");
    case "meter": return `${block.label} (${Math.round(block.percent)}%)`;
  }
}

/** The finished message: the designed version and the plain-text one every email ships with. */
export function render(mail: Email, context: Context) {
  const text = [
    mail.title,
    ...mail.blocks.map((block) => plain(block, context.site)),
    `The Ncheta team${context.replies ? `\n${REPLY}.` : ""}`,
    ["--", ...(context.site ? (mail.links ?? []).map(([l, p]) => `${l}: ${context.site}${p}`) : []), mail.why, "Ncheta, Lagos, Nigeria"].join("\n"),
  ].filter(Boolean).join("\n\n");
  return { subject: mail.subject, html: page(mail, context), text };
}

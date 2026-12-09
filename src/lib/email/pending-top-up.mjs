// Approved 12-section campaign layout (NovaMail prospector mold) in FollowMe's palette.
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

const site = "https://www.followm.click";
const footerGroups = [
  ["Explore", [["Home", "/en"], ["YouTube services", "/en/youtube"], ["Service catalog", "/servicos"], ["Guides and tools", "/en/guides"]]],
  ["Your account", [["Sign in", "/login"], ["Add funds", "/painel/saldo"], ["My orders", "/painel/pedidos"], ["Reset password", "/esqueci-senha"]]],
  ["Help", [["Help center", "/faq"], ["Contact support", "/painel/tickets"], ["Terms and refunds", "/termos"]]],
];

function renderFooterLinks() {
  const groups = footerGroups.map(([title, links]) => {
    const items = links.map(([label, path]) =>
      `<a href="${site}${path}" style="display:block;padding:3px 0;color:#EEE5FF;text-decoration:underline;font-size:13px;line-height:20px">${label}</a>`
    ).join("");
    return `<td class="footcol" width="33%" valign="top" align="left" style="padding:0 8px 12px 0"><strong style="color:#ffffff;font-size:14px;line-height:22px">${title}</strong>${items}</td>`;
  }).join("");
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:22px;border-top:1px solid rgba(255,255,255,.3);padding-top:18px"><tr>${groups}</tr></table>`;
}

export function renderPendingTopUpEmail({ firstName, amount, currency, platform }) {
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Expected a positive top-up amount");
  const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
  const shortBadge = formatted.replace(/\.00$/, "");
  const subject = platform === "YouTube"
    ? `${firstName}, which video would you choose first?`
    : `${firstName}, what would you start with?`;
  const isYouTube = platform === "YouTube";
  const headline = isYouTube ? "Start with the video you’d share." : "Pick up where you left off.";
  const heroSize = headline.length <= 24 ? 72 : 56;
  const opening = isYouTube
    ? "Maybe it’s the upload you nearly kept in drafts. Or the one you’d send a friend who asked, “What’s your channel about?” If a particular video came to mind, start there."
    : "Once your top-up goes through, you can choose a service, set the quantity, and see the price before you place your order.";
  const preheader = `Your ${formatted} top-up is still pending. You can use a different card in Stripe checkout.`;
  const html = `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${escapeHtml(subject)}</title>
<meta name="color-scheme" content="light">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
  body{margin:0;padding:0;background:#FAF7FF}
  a{text-decoration:none}
  @media (max-width:620px){
    .w{width:100%!important}
    .px{padding-left:20px!important;padding-right:20px!important}
    .hero{font-size:48px!important;line-height:50px!important}
    .stack{display:block!important;width:100%!important;border:0!important;padding:10px 0!important}
    .pill{width:46%!important}
  }
  @media(max-width:520px){.footcol{display:block!important;width:100%!important}}
</style>
</head>
<body style="margin:0;padding:0;background:#FAF7FF">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF7FF">
<tr><td align="center" style="padding:24px 0">
<table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">

<!-- 1. Offer bar -->
<tr><td style="background:#6732BD;padding:18px 22px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td width="130" valign="middle">
      <table role="presentation" cellpadding="0" cellspacing="0" style="transform:rotate(-6deg)"><tr><td style="background:#FACF55;background-image:linear-gradient(135deg,#FACF55,#59329E);border-radius:10px;width:118px;height:74px;text-align:center;vertical-align:middle;border:3px solid #21152F">
        <span style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:34px;line-height:34px;color:#ffffff;text-shadow:0 2px 0 rgba(20,24,31,.35)">${escapeHtml(shortBadge)}</span>
      </td></tr></table>
    </td>
    <td valign="middle" align="right" style="font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-weight:800;font-size:17px;line-height:24px;color:#ffffff;letter-spacing:.3px;text-transform:uppercase">
      FollowMe account<br><span style="color:#FACF55">Pending top-up</span>
    </td>
  </tr></table>
</td></tr>

<!-- 2. Hero -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:34px 30px 10px">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:34px;line-height:40px;color:#6732BD">FollowMe</div>
  <div class="hero" style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:${heroSize}px;line-height:1.04;color:#6732BD;letter-spacing:-1px;padding-top:12px">${escapeHtml(headline)}</div>
  <div style="font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-size:18px;line-height:27px;color:#21152F;padding:18px 10px 6px">Hi ${escapeHtml(firstName)}. ${escapeHtml(opening)}</div>
</td></tr>

<!-- 3. Offer card -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:22px 40px 8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#6732BD;border-radius:16px;border:4px solid #ffffff"><tr>
    <td class="stack" width="46%" valign="middle" style="padding:26px 10px 26px 26px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
      <div style="font-weight:800;font-size:20px;line-height:24px">YOUR TOP-UP</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:52px;line-height:54px;color:#FACF55">${escapeHtml(formatted)}</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:34px;color:#FACF55">${escapeHtml(currency.toUpperCase())}</div>
    </td>
    <td class="stack" width="8%" align="center" valign="middle" style="border-left:2px solid rgba(255,255,255,.75)">
      <div style="width:36px;height:36px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 26px/36px Arial,sans-serif;text-align:center;margin-left:-19px">+</div>
    </td>
    <td class="stack" width="46%" valign="middle" style="padding:26px 22px 26px 6px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
      <div style="font-weight:800;font-size:20px;line-height:24px">YOUR CHOICE</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:40px;line-height:42px;color:#FACF55">Any Card</div>
      <div style="font-weight:800;font-size:15px;line-height:21px">CREDIT OR DEBIT<br>SECURE STRIPE CHECKOUT</div>
    </td>
  </tr></table>
</td></tr>

<!-- 4. Dashed note -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:16px 70px 6px">
  <div style="border:3px dashed #6732BD;border-radius:12px;padding:16px 10px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-weight:800;font-size:20px;line-height:26px;color:#6732BD">Your first payment attempt didn’t go through. You can use a different card.</div>
</td></tr>

<!-- 5. Big CTA -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:26px 40px 36px">
  <a href="${site}/painel/saldo" style="display:block;background:#FACF55;border:3px solid #21152F;border-radius:8px;box-shadow:6px 6px 0 #21152F;padding:18px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:28px;line-height:32px;color:#21152F;text-align:center;text-transform:uppercase">Continue my ${escapeHtml(formatted)} top-up</a>
</td></tr>

<!-- wave: light -> brand -->
<tr><td style="background:#FAF7FF;line-height:0;font-size:0"><div style="height:44px;background:#6732BD;border-radius:55% 45% 0 0 / 100% 100% 0 0"></div></td></tr>

<!-- 6. Facts bar -->
<tr><td class="px" align="center" style="background:#6732BD;padding:18px 30px 6px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="font-family:'JetBrains Mono',Menlo,monospace;font-weight:600;font-size:13px;letter-spacing:1.5px;color:#EEE5FF">FULL CONTROL BEFORE YOU ORDER</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px"><tr>
    <td width="50%" align="center" style="border-right:1px solid rgba(255,255,255,.45);padding:6px 0 14px">
      <div style="font-size:26px;line-height:30px;color:#FACF55">01</div>
      <div style="font-weight:800;font-size:22px;line-height:28px">PICK YOUR SERVICE</div>
    </td>
    <td width="50%" align="center" style="padding:6px 0 14px">
      <div style="font-weight:800;font-size:32px;line-height:32px">02</div>
      <div style="font-weight:800;font-size:22px;line-height:28px">SEE THE TOTAL FIRST</div>
    </td>
  </tr></table>
</td></tr>

<!-- 7. All-in-one + icons -->
<tr><td class="px" align="center" style="background:#6732BD;padding:6px 30px 10px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="border-top:1px solid rgba(255,255,255,.45);padding-top:26px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:38px;line-height:44px">From top-up to first order</div>
  <div style="font-size:17px;line-height:24px;color:#EEE5FF;padding-top:6px">You decide where your balance goes. Here’s how to pick up where you left off.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px"><tr>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#EEDCF9;color:#59329E;font:800 30px/56px Arial,sans-serif;text-align:center">✉</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Open Add Funds</div>
      <div style="font-size:14px;line-height:19px;color:#EEE5FF;padding-top:6px">Sign in and select Pay beside your pending top-up.</div>
    </td>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#EEDCF9;color:#59329E;font:800 30px/56px Arial,sans-serif;text-align:center">↗</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Choose a service</div>
      <div style="font-size:14px;line-height:19px;color:#EEE5FF;padding-top:6px">Check which link the service needs and choose your quantity.</div>
    </td>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#EEDCF9;color:#59329E;font:800 28px/56px Arial,sans-serif;text-align:center">$</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Review your total</div>
      <div style="font-size:14px;line-height:19px;color:#EEE5FF;padding-top:6px">Confirm the price before ordering. Track progress under My Orders.</div>
    </td>
  </tr></table>
</td></tr>

<!-- 8. Pills -->
<tr><td class="px" align="center" style="background:#6732BD;padding:24px 30px 8px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif">
  <div style="border-top:1px solid rgba(255,255,255,.45);padding-top:24px;font-family:'JetBrains Mono',Menlo,monospace;font-weight:600;font-size:13px;letter-spacing:1.5px;color:#EEE5FF">EXPLORE FOLLOWME</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:16px"><tr>
    <td class="pill" style="padding:6px"><a href="${site}/en/youtube" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">YOUTUBE</a></td>
    <td class="pill" style="padding:6px"><a href="${site}/servicos" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">SERVICES</a></td>
  </tr><tr>
    <td class="pill" style="padding:6px"><a href="${site}/painel/pedidos" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">MY ORDERS</a></td>
    <td class="pill" style="padding:6px"><a href="${site}/faq" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">HELP CENTER</a></td>
  </tr></table>
</td></tr>

<!-- 9. Promise card -->
<tr><td class="px" align="center" style="background:#6732BD;padding:30px 40px 10px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border:5px solid #59329E;border-radius:22px"><tr>
    <td class="stack" width="42%" valign="middle" style="padding:22px 6px 22px 20px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;transform:rotate(-4deg);box-shadow:0 10px 24px rgba(20,24,31,.25)"><tr><td style="padding:12px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif">
        <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:17px;color:#21152F">FollowMe</div>
        <div style="height:56px;border-radius:8px;background:#FACF55;background-image:linear-gradient(135deg,#FACF55,#59329E);margin:8px 0"></div>
        <div style="height:7px;border-radius:4px;background:#E2E5E0;margin:6px 0"></div>
        <div style="height:7px;width:70%;border-radius:4px;background:#E2E5E0;margin:6px 0"></div>
        <div style="display:inline-block;margin-top:8px;background:#6732BD;color:#fff;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:800">ADD FUNDS</div>
        <div style="float:right;margin-top:10px;font-size:11px;font-weight:800;color:#59329E">${escapeHtml(formatted)}</div>
      </td></tr></table>
    </td>
    <td class="stack" width="58%" valign="middle" style="padding:22px 20px 22px 14px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#6732BD">
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:34px">Before you place an order</div>
      <div style="font-size:17px;line-height:30px;padding-top:10px;color:#6732BD">
        <span style="color:#59329E">✔</span> Choose your social network<br>
        <span style="color:#59329E">✔</span> Pick the exact service<br>
        <span style="color:#59329E">✔</span> Paste your video or profile link<br>
        <span style="color:#59329E">✔</span> Review the exact total first<br>
        <span style="color:#59329E">✔</span> Track delivery in My Orders
      </div>
    </td>
  </tr></table>
</td></tr>

<tr><td class="px" align="center" style="background:#6732BD;padding:28px 40px 34px">
  <a href="${site}/servicos" style="display:block;background:#FACF55;border:3px solid #21152F;border-radius:8px;box-shadow:6px 6px 0 #21152F;padding:16px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:28px;line-height:32px;color:#21152F;text-align:center;text-transform:uppercase">Explore services</a>
</td></tr>

<!-- wave: brand -> light -->
<tr><td style="background:#6732BD;line-height:0;font-size:0"><div style="height:44px;background:#FAF7FF;border-radius:45% 55% 0 0 / 100% 100% 0 0"></div></td></tr>

<!-- 10. Taped note -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:10px 50px 8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="transform:rotate(-1.5deg)"><tr><td style="position:relative;background:#6732BD;border-radius:10px;padding:26px 24px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-size:21px;line-height:30px;color:#ffffff;text-align:center">
    <div style="position:absolute;left:-14px;top:-12px;width:70px;height:22px;background:rgba(242,201,76,.75);transform:rotate(-35deg)"></div>
    Need a hand? <span style="color:#FACF55;font-weight:800">Reply to this email</span> with the link you have in mind. We can help you compare options or get back into checkout.
  </td></tr></table>
</td></tr>

<!-- 11. Gift card -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:26px 40px 0">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:40px;line-height:44px;color:#6732BD">Ready when you are</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px auto 0;transform:rotate(-5deg)"><tr><td style="position:relative;width:300px;height:170px;border-radius:18px;background:#FACF55;background-image:linear-gradient(160deg,#59329E,#FACF55);text-align:center;vertical-align:middle;box-shadow:0 14px 30px rgba(20,24,31,.25)">
    <div style="position:absolute;left:70px;top:0;bottom:0;width:22px;background:#6732BD"></div>
    <div style="position:absolute;left:0;right:0;top:44px;height:22px;background:#6732BD"></div>
    <div style="position:relative;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:74px;line-height:76px;color:#ffffff;text-shadow:0 3px 0 rgba(20,24,31,.3);padding-left:60px">${escapeHtml(shortBadge)}</div>
    <div style="position:relative;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:28px;line-height:30px;color:#ffffff;padding-left:60px">TOP-UP</div>
  </td></tr></table>
</td></tr>

<tr><td class="px" align="center" style="background:#FAF7FF;padding:34px 40px 10px">
  <a href="${site}/painel/saldo" style="display:block;background:#59329E;border:3px solid #21152F;border-radius:8px;box-shadow:6px 6px 0 #21152F;padding:16px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:28px;line-height:32px;color:#FFFFFF;text-align:center;text-transform:uppercase">Continue my ${escapeHtml(formatted)} top-up</a>
</td></tr>
<tr><td class="px" align="center" style="background:#FAF7FF;padding:18px 40px 36px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:28px;line-height:34px;color:#6732BD">Try any card in secure Stripe checkout.</td></tr>

<!-- 12. Footer -->
<tr><td class="px" align="center" style="background:#6732BD;padding:34px 30px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:36px;line-height:40px">FollowMe</div>
  <div style="font-size:17px;line-height:24px;color:#EEE5FF;padding-top:6px">Services and support for your account.</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto 0"><tr>
    <td style="padding:0 7px"><a href="${site}/en" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 20px/44px Arial,sans-serif;text-align:center">✉</a></td>
    <td style="padding:0 7px"><a href="${site}/painel/tickets" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 20px/44px Arial,sans-serif;text-align:center">?</a></td>
    <td style="padding:0 7px"><a href="${site}/painel/saldo" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 20px/44px Arial,sans-serif;text-align:center">★</a></td>
  </tr></table>
  ${renderFooterLinks()}
  <div style="font-size:12px;line-height:20px;padding-top:16px;color:#EEE5FF">You’re receiving this email because you started a top-up on FollowMe · <a style="color:#ffffff;font-weight:700;text-decoration:underline" href="mailto:followme@nexaclouds.online">Support</a></div>
  <div style="font-size:12px;line-height:20px;padding-top:10px"><a href="https://novaemail.online/?ref=badge" style="color:#ffffff;font-weight:700;text-decoration:underline">Powered by NovaMail</a></div>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>`;
  return { subject, preheader, html };
}

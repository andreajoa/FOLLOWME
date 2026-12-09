// Campaign layout from the approved NovaMail prospector HTML.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

const site = "https://www.followm.click";
const footerGroups = [
  ["Explore", [["Home", "/en"], ["YouTube services", "/en/youtube"], ["Service catalog", "/servicos"], ["Guides and tools", "/en/guides"]]],
  ["Your account", [["Sign in", "/login"], ["Add funds", "/painel/saldo"], ["My orders", "/painel/pedidos"], ["Reset password", "/esqueci-senha"]]],
  ["Help", [["Help center", "/faq"], ["Contact support", "/painel/tickets"], ["Terms and refunds", "/termos"]]],
];

function renderFooter() {
  const groups = footerGroups.map(([title, links]) => {
    const items = links.map(([label, path]) =>
      `<a href="${site}${path}" style="display:block;padding:4px 0;color:#f0e5ff;text-decoration:underline;font:14px/20px Arial">${label}</a>`
    ).join("");
    return `<td class="footcol" width="33%" valign="top" style="padding:0 8px 12px 0"><strong style="color:white;font:700 15px/24px Arial">${title}</strong>${items}</td>`;
  }).join("");
  return `<tr><td class="pad" bgcolor="#261941" style="padding:26px 32px;color:#f2ebff">
    <a href="${site}/en" style="color:white;text-decoration:none;font:700 26px Arial;letter-spacing:-1px">FollowMe</a>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:20px"><tr>${groups}</tr></table>
    <div style="padding-top:15px;border-top:1px solid #685381;font:12px/19px Arial;color:#ddcfee">You’re receiving this email because you started a top-up on FollowMe.</div>
    <a href="https://novaemail.online/?ref=badge" style="display:inline-block;margin-top:12px;color:white;text-decoration:none;font:13px/22px Arial">Powered by <strong>NovaMail</strong></a>
  </td></tr>`;
}

export function renderPendingTopUpEmail({ firstName, amount, currency, platform }) {
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Expected a positive top-up amount");
  const formatted = new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
  const subject = platform === "YouTube"
    ? `${firstName}, which video would you choose first?`
    : `${firstName}, what would you start with?`;
  const isYouTube = platform === "YouTube";
  const headline = isYouTube ? "Start with the video you’d share." : "Pick up where you left off.";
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
  body{margin:0;padding:0;background:#faf7ff}
  a{text-decoration:none}
  @media (max-width:620px){
    .w{width:100%!important}
    .px{padding-left:20px!important;padding-right:20px!important}
    .hero{font-size:64px!important;line-height:60px!important}
    .stack{display:block!important;width:100%!important;border:0!important;padding:10px 0!important}
    .pill{width:46%!important}
  }
@media(max-width:520px){.footcol{display:block!important;width:100%!important}}
</style>
</head>
<body style="margin:0;padding:0;background:#faf7ff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf7ff">
<tr><td align="center" style="padding:24px 0">
<table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">

<!-- 1. Offer bar -->
<tr><td style="background:#6732bd;padding:18px 22px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td width="130" valign="middle">
      <!-- "gift card": NovaMail price card drawn in HTML -->
      <table role="presentation" cellpadding="0" cellspacing="0" style="transform:rotate(-6deg)"><tr><td style="background:#facf55;background-image:linear-gradient(135deg,#facf55,#59329e);border-radius:10px;width:118px;height:74px;text-align:center;vertical-align:middle;border:3px solid #21152f">
        <span style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:38px;line-height:38px;color:#ffffff;text-shadow:0 2px 0 rgba(20,24,31,.35)">${escapeHtml(formatted)}</span>
      </td></tr></table>
    </td>
    <td valign="middle" align="right" style="font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-weight:800;font-size:17px;line-height:24px;color:#ffffff;letter-spacing:.3px;text-transform:uppercase">
      FollowMe account<br>Pending top-up
    </td>
  </tr></table>
</td></tr>

<!-- 2. Hero -->
<tr><td class="px" align="center" style="background:#faf7ff;padding:34px 30px 10px">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:34px;line-height:40px;color:#6732bd">FollowMe</div>
  <div class="hero" style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:92px;line-height:86px;color:#6732bd;letter-spacing:-1px;padding-top:12px">${headline}</div>
  <div style="font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-size:18px;line-height:27px;color:#21152f;padding:18px 10px 6px">${"Hi "+escapeHtml(firstName)+". "+opening}</div>
</td></tr>

<!-- 3. Offer card -->
<tr><td class="px" align="center" style="background:#faf7ff;padding:22px 40px 8px">
  <table role="presentation" width="${escapeHtml(formatted)}" cellpadding="0" cellspacing="0" style="background:#6732bd;border-radius:16px;border:4px solid #ffffff"><tr>
    <td class="stack" width="46%" valign="middle" style="padding:26px 10px 26px 26px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
      <div style="font-weight:800;font-size:20px;line-height:24px">YOUR TOP-UP</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:62px;line-height:58px;color:#facf55">${escapeHtml(formatted)}</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:34px;line-height:36px;color:#facf55">${escapeHtml(currency.toUpperCase())}</div>
    </td>
    <td class="stack" width="8%" align="center" valign="middle" style="border-left:2px solid rgba(255,255,255,.75)">
      <div style="width:36px;height:36px;border-radius:50%;background:#ffffff;color:#6732bd;font:800 26px/36px Arial,sans-serif;text-align:center;margin-left:-19px">+</div>
    </td>
    <td class="stack" width="46%" valign="middle" style="padding:26px 22px 26px 6px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
      <div style="font-weight:800;font-size:20px;line-height:24px">YOUR CHOICE</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:46px;line-height:46px;color:#facf55">Pay by card</div>
      <div style="font-weight:800;font-size:16px;line-height:21px">CREDIT OR DEBIT<br>SECURE STRIPE CHECKOUT</div>
    </td>
  </tr></table>
</td></tr>

<!-- 4. Dashed note -->
<tr><td class="px" align="center" style="background:#faf7ff;padding:16px 70px 6px">
  <div style="border:3px dashed #6732bd;border-radius:12px;padding:16px 10px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-weight:800;font-size:20px;line-height:26px;color:#6732bd">Your first payment attempt didn’t go through. You can use a different card.</div>
</td></tr>

<!-- 5. Big CTA -->
<tr><td class="px" align="center" style="background:#faf7ff;padding:26px 40px 36px">
  <a href="https://www.followm.click/painel/saldo" style="display:block;background:#facf55;border:3px solid #21152f;border-radius:8px;box-shadow:6px 6px 0 #21152f;padding:18px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:34px;color:#21152f;text-align:center;text-transform:uppercase">Continue my ${escapeHtml(formatted)} top-up</a>
</td></tr>

<!-- wave: light -> blue -->
<tr><td style="background:#faf7ff;line-height:0;font-size:0"><div style="height:44px;background:#6732bd;border-radius:55% 45% 0 0 / ${escapeHtml(formatted)} ${escapeHtml(formatted)} 0 0"></div></td></tr>

<!-- 7. All-in-one + icons -->
<tr><td class="px" align="center" style="background:#6732bd;padding:6px 30px 10px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="border-top:1px solid rgba(255,255,255,.45);padding-top:26px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:38px;line-height:44px">From top-up to first order</div>
  <div style="font-size:17px;line-height:24px;color:#eee5ff;padding-top:6px">You decide where your balance goes. Here’s how to pick up where you left off.</div>
  <table role="presentation" width="${escapeHtml(formatted)}" cellpadding="0" cellspacing="0" style="margin-top:22px"><tr>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#eedcf9;color:#59329e;font:800 30px/56px Arial,sans-serif;text-align:center">✉</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Open Add Funds</div>
      <div style="font-size:14px;line-height:19px;color:#eee5ff;padding-top:6px">Sign in and select Pay beside your pending top-up.</div>
    </td>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#eedcf9;color:#59329e;font:800 30px/56px Arial,sans-serif;text-align:center">↗</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Choose a service</div>
      <div style="font-size:14px;line-height:19px;color:#eee5ff;padding-top:6px">Check which link the service needs and choose your quantity.</div>
    </td>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#eedcf9;color:#59329e;font:800 28px/56px Arial,sans-serif;text-align:center">$</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Review your total</div>
      <div style="font-size:14px;line-height:19px;color:#eee5ff;padding-top:6px">Confirm the price before ordering. You can follow progress under My Orders.</div>
    </td>
  </tr></table>
</td></tr>

<!-- wave: blue -> light -->
<tr><td style="background:#6732bd;line-height:0;font-size:0"><div style="height:44px;background:#faf7ff;border-radius:45% 55% 0 0 / ${escapeHtml(formatted)} ${escapeHtml(formatted)} 0 0"></div></td></tr>

<!-- 10. Taped note -->
<tr><td class="px" align="center" style="background:#faf7ff;padding:10px 50px 8px">
  <table role="presentation" width="${escapeHtml(formatted)}" cellpadding="0" cellspacing="0" style="transform:rotate(-1.5deg)"><tr><td style="position:relative;background:#6732bd;border-radius:10px;padding:26px 24px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-size:21px;line-height:30px;color:#ffffff;text-align:center">
    <div style="position:absolute;left:-14px;top:-12px;width:70px;height:22px;background:rgba(242,201,76,.75);transform:rotate(-35deg)"></div>
    Need a hand? <span style="color:#facf55;font-weight:800">Reply to this email</span> with the link you have in mind. We can help you compare the options or get back into checkout.
  </td></tr></table>
</td></tr>

${renderFooter()}</table></td></tr></table></body></html>`;
  return { subject, preheader, html };
}

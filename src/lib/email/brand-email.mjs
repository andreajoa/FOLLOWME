// Shared by the FollowMe password, support and owner notifications.
export function brandEmail({ title, label, body, footer = "", url = "", cta = "", pre = title }) {
  const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${esc(title)}</title>
<meta name="color-scheme" content="light">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
  body{margin:0;padding:0;background:#FAF7FF}
  a{text-decoration:none}
  @media (max-width:620px){
    .w{width:100%!important}
    .px{padding-left:20px!important;padding-right:20px!important}
    .hero{font-size:64px!important;line-height:60px!important}
    .stack{display:block!important;width:100%!important;border:0!important;padding:10px 0!important}
    .pill{width:46%!important}
  }
</style>
</head>
<body style="margin:0;padding:0;background:#FAF7FF">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(pre)}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF7FF">
<tr><td align="center" style="padding:24px 0">
<table role="presentation" class="w" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px">

<!-- 1. Offer bar -->
<tr><td style="background:#6732BD;padding:18px 22px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td width="130" valign="middle">
      <!-- "gift card": NovaMail price card drawn in HTML -->
      <table role="presentation" cellpadding="0" cellspacing="0" style="transform:rotate(-6deg)"><tr><td style="background:#FACF55;background-image:linear-gradient(135deg,#FACF55,#59329E);border-radius:10px;width:118px;height:74px;text-align:center;vertical-align:middle;border:3px solid #21152F">
        <span style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:38px;line-height:38px;color:#ffffff;text-shadow:0 2px 0 rgba(20,24,31,.35)">FM</span>
      </td></tr></table>
    </td>
    <td valign="middle" align="right" style="font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-weight:800;font-size:17px;line-height:24px;color:#ffffff;letter-spacing:.3px;text-transform:uppercase">
      FollowMe<br><span style="color:#FACF55">${esc(label)}</span>
    </td>
  </tr></table>
</td></tr>

<!-- 2. Hero -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:34px 30px 10px">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:34px;line-height:40px;color:#6732BD">FollowMe</div>
  <div class="hero" style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:58px;line-height:1.04;color:#6732BD;letter-spacing:-1px;padding-top:12px">${esc(title)}</div>
  <div style="font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-size:18px;line-height:27px;color:#21152F;padding:18px 10px 6px">${body}</div>
</td></tr>

<!-- 3. Offer card -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:22px 40px 8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#6732BD;border-radius:16px;border:4px solid #ffffff"><tr>
    <td class="stack" width="46%" valign="middle" style="padding:26px 10px 26px 26px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
      <div style="font-weight:800;font-size:20px;line-height:24px">ACESSE</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:62px;line-height:58px;color:#FACF55">Painel</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:34px;line-height:36px;color:#FACF55">Serviços</div>
    </td>
    <td class="stack" width="8%" align="center" valign="middle" style="border-left:2px solid rgba(255,255,255,.75)">
      <div style="width:36px;height:36px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 26px/36px Arial,sans-serif;text-align:center;margin-left:-19px">+</div>
    </td>
    <td class="stack" width="46%" valign="middle" style="padding:26px 22px 26px 6px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
      <div style="font-weight:800;font-size:20px;line-height:24px">CONTE COM</div>
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:46px;line-height:46px;color:#FACF55">Suporte</div>
      <div style="font-weight:800;font-size:16px;line-height:21px">DIRETO PELO SEU PAINEL</div>
    </td>
  </tr></table>
</td></tr>

<!-- 4. Dashed note -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:16px 70px 6px">
  <div style="border:3px dashed #6732BD;border-radius:12px;padding:16px 10px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-weight:800;font-size:20px;line-height:26px;color:#6732BD">Consulte seus pedidos e acompanhe o saldo no seu painel.</div>
</td></tr>

<!-- 5. Big CTA -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:26px 40px 36px">
  <a href="${esc(url || "https://www.followm.click/painel")}" style="display:block;background:#FACF55;border:3px solid #21152F;border-radius:8px;box-shadow:6px 6px 0 #21152F;padding:18px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:34px;color:#21152F;text-align:center;text-transform:uppercase">${esc(cta || "Abrir FollowMe")}</a>
</td></tr>

<!-- wave: light -> blue -->
<tr><td style="background:#FAF7FF;line-height:0;font-size:0"><div style="height:44px;background:#6732BD;border-radius:55% 45% 0 0 / 100% 100% 0 0"></div></td></tr>

<!-- 6. Facts bar -->
<tr><td class="px" align="center" style="background:#6732BD;padding:18px 30px 6px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="font-family:'JetBrains Mono',Menlo,monospace;font-weight:600;font-size:13px;letter-spacing:1.5px;color:#EEE5FF">NO SEU PAINEL</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px"><tr>
    <td width="50%" align="center" style="border-right:1px solid rgba(255,255,255,.45);padding:6px 0 14px">
      <div style="font-size:26px;line-height:30px;color:#FACF55">01</div>
      <div style="font-weight:800;font-size:24px;line-height:30px">ESCOLHA O SERVIÇO</div>
    </td>
    <td width="50%" align="center" style="padding:6px 0 14px">
      <div style="font-weight:800;font-size:34px;line-height:34px">02</div>
      <div style="font-weight:800;font-size:24px;line-height:30px">CONFIRA O VALOR</div>
    </td>
  </tr></table>
</td></tr>

<!-- 7. All-in-one + icons -->
<tr><td class="px" align="center" style="background:#6732BD;padding:6px 30px 10px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="border-top:1px solid rgba(255,255,255,.45);padding-top:26px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:38px;line-height:44px">Como funciona</div>
  <div style="font-size:17px;line-height:24px;color:#EEE5FF;padding-top:6px">Você escolhe o serviço e a quantidade.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px"><tr>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#EEDCF9;color:#59329E;font:800 30px/56px Arial,sans-serif;text-align:center">✉</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Explore os serviços</div>
      <div style="font-size:14px;line-height:19px;color:#EEE5FF;padding-top:6px">Veja as opções disponíveis para sua rede.</div>
    </td>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#EEDCF9;color:#59329E;font:800 30px/56px Arial,sans-serif;text-align:center">↗</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Confira o link</div>
      <div style="font-size:14px;line-height:19px;color:#EEE5FF;padding-top:6px">Use o endereço indicado na descrição do serviço.</div>
    </td>
    <td class="stack" width="33%" align="center" valign="top" style="padding:0 8px">
      <div style="width:56px;height:56px;border-radius:14px;background:#EEDCF9;color:#59329E;font:800 28px/56px Arial,sans-serif;text-align:center">$</div>
      <div style="font-weight:800;font-size:17px;line-height:22px;padding-top:12px">Acompanhe o pedido</div>
      <div style="font-size:14px;line-height:19px;color:#EEE5FF;padding-top:6px">Consulte o andamento em Meus pedidos.</div>
    </td>
  </tr></table>
</td></tr>

<!-- 8. Pills -->
<tr><td class="px" align="center" style="background:#6732BD;padding:24px 30px 8px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif">
  <div style="border-top:1px solid rgba(255,255,255,.45);padding-top:24px;font-family:'JetBrains Mono',Menlo,monospace;font-weight:600;font-size:13px;letter-spacing:1.5px;color:#EEE5FF">ACESSE O PAINEL</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:16px"><tr>
    <td class="pill" style="padding:6px"><a href="https://www.followm.click/servicos" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">Serviços</a></td>
    <td class="pill" style="padding:6px"><a href="https://www.followm.click/painel/pedidos" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">PEDIDOS</a></td>
  </tr><tr>
    <td class="pill" style="padding:6px"><a href="https://www.followm.click/painel/saldo" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">SALDO</a></td>
    <td class="pill" style="padding:6px"><a href="https://www.followm.click/faq" style="display:block;width:190px;background:#59329E;border-radius:999px;padding:12px 0;text-align:center;font-weight:800;font-size:17px;color:#ffffff">AJUDA</a></td>
  </tr></table>
</td></tr>

<!-- 9. Promise card -->
<tr><td class="px" align="center" style="background:#6732BD;padding:30px 40px 10px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border:5px solid #59329E;border-radius:22px"><tr>
    <td class="stack" width="42%" valign="middle" style="padding:22px 6px 22px 20px">
      <!-- drawn newsletter preview instead of a product photo -->
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;transform:rotate(-4deg);box-shadow:0 10px 24px rgba(20,24,31,.25)"><tr><td style="padding:12px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif">
        <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:17px;color:#21152F">FollowMe</div>
        <div style="height:56px;border-radius:8px;background:#FACF55;background-image:linear-gradient(135deg,#FACF55,#59329E);margin:8px 0"></div>
        <div style="height:7px;border-radius:4px;background:#E2E5E0;margin:6px 0"></div>
        <div style="height:7px;width:70%;border-radius:4px;background:#E2E5E0;margin:6px 0"></div>
        <div style="display:inline-block;margin-top:8px;background:#6732BD;color:#fff;border-radius:6px;padding:5px 10px;font-size:11px;font-weight:800">ABRIR</div>
        <div style="float:right;margin-top:10px;font-size:11px;font-weight:800;color:#59329E">PAINEL</div>
      </td></tr></table>
    </td>
    <td class="stack" width="58%" valign="middle" style="padding:22px 20px 22px 14px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#6732BD">
      <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:32px;line-height:36px">Antes de começar</div>
      <div style="font-size:18px;line-height:31px;padding-top:10px;color:#6732BD">
        <span style="color:#59329E">✔</span> Rede social<br>
        <span style="color:#59329E">✔</span> Serviço desejado<br>
        <span style="color:#59329E">✔</span> Link de destino<br>
        <span style="color:#59329E">✔</span> Quantidade<br>
        <span style="color:#59329E">✔</span> Valor total
      </div>
    </td>
  </tr></table>
</td></tr>

<tr><td class="px" align="center" style="background:#6732BD;padding:28px 40px 34px">
  <a href="https://www.followm.click/servicos" style="display:block;background:#FACF55;border:3px solid #21152F;border-radius:8px;box-shadow:6px 6px 0 #21152F;padding:16px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:34px;color:#21152F;text-align:center;text-transform:uppercase">Ver serviços</a>
</td></tr>

<!-- wave: blue -> light -->
<tr><td style="background:#6732BD;line-height:0;font-size:0"><div style="height:44px;background:#FAF7FF;border-radius:45% 55% 0 0 / 100% 100% 0 0"></div></td></tr>

<!-- 10. Taped note -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:10px 50px 8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="transform:rotate(-1.5deg)"><tr><td style="position:relative;background:#6732BD;border-radius:10px;padding:26px 24px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;font-size:21px;line-height:30px;color:#ffffff;text-align:center">
    <div style="position:absolute;left:-14px;top:-12px;width:70px;height:22px;background:rgba(242,201,76,.75);transform:rotate(-35deg)"></div>
    ${"Precisa de ajuda? Abra um ticket no painel FollowMe."}
  </td></tr></table>
</td></tr>

<!-- 11. Gift card -->
<tr><td class="px" align="center" style="background:#FAF7FF;padding:26px 40px 0">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:40px;line-height:44px;color:#6732BD">Seu próximo passo</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px auto 0;transform:rotate(-5deg)"><tr><td style="position:relative;width:300px;height:170px;border-radius:18px;background:#FACF55;background-image:linear-gradient(160deg,#59329E,#FACF55);text-align:center;vertical-align:middle;box-shadow:0 14px 30px rgba(20,24,31,.25)">
    <div style="position:absolute;left:70px;top:0;bottom:0;width:22px;background:#6732BD"></div>
    <div style="position:absolute;left:0;right:0;top:44px;height:22px;background:#6732BD"></div>
    <div style="position:relative;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:84px;line-height:84px;color:#ffffff;text-shadow:0 3px 0 rgba(20,24,31,.3);padding-left:60px">FM</div>
    <div style="position:relative;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:32px;color:#ffffff;padding-left:60px">PAINEL</div>
  </td></tr></table>
</td></tr>

<tr><td class="px" align="center" style="background:#FAF7FF;padding:34px 40px 10px">
  <a href="${esc(url || "https://www.followm.click/painel")}" style="display:block;background:#59329E;border:3px solid #21152F;border-radius:8px;box-shadow:6px 6px 0 #21152F;padding:16px 10px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:34px;color:#FFFFFF;text-align:center;text-transform:uppercase">${esc(cta || "Abrir FollowMe")}</a>
</td></tr>
<tr><td class="px" align="center" style="background:#FAF7FF;padding:18px 40px 36px;font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:800;font-size:30px;line-height:36px;color:#6732BD">Sua conta FollowMe</td></tr>

<!-- 12. Footer -->
<tr><td class="px" align="center" style="background:#6732BD;padding:34px 30px;font-family:'Instrument Sans',Arial,Helvetica,sans-serif;color:#ffffff">
  <div style="font-family:'Bricolage Grotesque',Arial,Helvetica,sans-serif;font-weight:700;font-size:36px;line-height:40px">FollowMe</div>
  <div style="font-size:17px;line-height:24px;color:#EEE5FF;padding-top:6px">Serviços e suporte para sua conta.</div>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px auto 0"><tr>
    <td style="padding:0 7px"><a href="https://www.followm.click/" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 20px/44px Arial,sans-serif;text-align:center">✉</a></td>
    <td style="padding:0 7px"><a href="https://www.followm.click/painel/tickets" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 20px/44px Arial,sans-serif;text-align:center">?</a></td>
    <td style="padding:0 7px"><a href="https://www.followm.click/painel/saldo" style="display:block;width:44px;height:44px;border-radius:50%;background:#ffffff;color:#6732BD;font:800 20px/44px Arial,sans-serif;text-align:center">★</a></td>
  </tr></table>
  <div style="font-size:12px;line-height:20px;padding-top:22px">FollowMe · <a style="color:#ffffff;font-weight:700;text-decoration:underline" href="mailto:followme@nexaclouds.online">Suporte</a>${footer ? `<br>${footer}` : ""}</div>
  <div style="font-size:12px;line-height:20px;padding-top:12px"><a href="https://novaemail.online/?ref=badge" style="color:#ffffff;font-weight:700;text-decoration:underline">Powered by NovaMail</a></div>
</td></tr>

</table>
</td></tr>
</table>
</body>
</html>
`;
}

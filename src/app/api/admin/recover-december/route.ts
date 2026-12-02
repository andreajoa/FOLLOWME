import { createHash } from "node:crypto";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createStripeDepositCheckout, retrieveStripeCheckoutSession } from "@/lib/stripe";

const campaign = "checkout-20261202";
const cutoff = new Date("2026-12-02T20:38:00Z");

export async function POST(req: Request) {
  const admin = await getCurrentUser();
  if (admin?.role !== "ADMIN" || req.headers.get("origin") !== "https://followm.click")
    return Response.json({}, {status:403});
  if (!process.env.RESEND_API_KEY) return Response.json({error:"email configuration"}, {status:503});
  const customers = await prisma.user.findMany({
    where:{ role:"USER",status:"ACTIVE", deposits:{some:{gateway:"STRIPE",checkoutUrl:{not:null},createdAt:{lte:cutoff}},none:{status:"PAID"}} },
    select:{id:true,email:true,locale:true,deposits:{orderBy:{createdAt:"desc"},where:{gateway:"STRIPE"}}}
  });
  const results:string[]=[];
  for (const user of customers) {
    try {
      const original=user.deposits.find(d=>d.createdAt<=cutoff && d.stripeSessionId && ["PENDING","EXPIRED"].includes(d.status));
      if (!original || original.currency!=="USD" || original.method!=="STRIPE_CARD") {results.push("ineligible");continue;}
      const key=createHash("sha256").update(campaign+user.id).digest("hex").slice(0,24);
      if (await prisma.ownerNotificationLog.findUnique({where:{id:key}})) {results.push("already sent");continue;}
      const sessions=await Promise.all(user.deposits.filter(d=>d.stripeSessionId).map(async d=>({d,s:await retrieveStripeCheckoutSession(d.stripeSessionId!)})));
      if (sessions.some(({s})=>s.payment_status==="paid" || s.status==="complete")) {results.push("paid or processing");continue;}
      let current=sessions.find(({d,s})=>d.amount===original.amount && d.currency===original.currency && d.status==="PENDING" && s.status==="open" && s.url);
      if (!current) {
        const txid="REC"+key;
        const d=await prisma.deposit.upsert({where:{txid},update:{},create:{txid,userId:user.id,method:"STRIPE_CARD",gateway:"STRIPE",amount:original.amount,currency:"USD",status:"PENDING",note:"Checkout recovery "+campaign}});
        if(d.status!=="PENDING"){results.push("closed");continue;}
        const s=await createStripeDepositCheckout({amount:d.amount,currency:"USD",method:"CARD",depositId:d.id,txid,userId:user.id,userEmail:user.email,brandName:"FollowMe",origin:"https://followm.click"});
        await prisma.deposit.update({where:{id:d.id},data:{stripeSessionId:s.id,externalId:s.id,checkoutUrl:s.url}});
        current={d,s:await retrieveStripeCheckoutSession(s.id)};
      }
      const {s,d}=current;
      if(s.status!=="open" || s.payment_status!=="unpaid" || !s.url || new URL(s.url).origin!=="https://checkout.stripe.com" || s.metadata?.userId!==user.id || s.metadata?.depositId!==d.id || s.amount_total!==Math.round(original.amount*100) || s.currency!=="usd" || !s.payment_method_types?.includes("card")) {results.push("validation failed");continue;}
      if(await prisma.deposit.count({where:{userId:user.id,status:"PAID"}})){results.push("paid");continue;}
      const pt=user.locale.startsWith("pt");
      const price=new Intl.NumberFormat(pt?"pt-BR":"en-US",{style:"currency",currency:"USD"}).format(original.amount);
      const subject=pt?"Concluir sua recarga de "+price+" no FollowMe":"Complete your "+price+" FollowMe top-up";
      const intro=pt?"Sua recarga de "+price+" no FollowMe ficou em aberto. Se quiser continuar, o link abaixo abre o checkout seguro da Stripe com o valor já preenchido. Basta informar os dados do cartão e confirmar.":"Your "+price+" FollowMe balance top-up is still open. The link below takes you straight to Stripe with the amount already filled in. Enter your card details and confirm whenever you’re ready.";
      const close=pt?"Se mudou de ideia, pode ignorar este e-mail.":"If you’ve changed your mind, you can ignore this email.";
      const from=(process.env.RESEND_FROM_EMAIL?.trim() && !process.env.RESEND_FROM_EMAIL.includes("onboarding@resend.dev")) ? process.env.RESEND_FROM_EMAIL.trim() : "FollowMe <followme@nexaclouds.online>";
      const sent=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+process.env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":campaign+"-sender2-"+key},body:JSON.stringify({from,to:[user.email],subject,text:[pt?"Olá,":"Hi,",intro,s.url,close,"FollowMe"].join("\n\n")})});
      const response=await sent.json();
      if(!sent.ok || !response.id){results.push("email "+sent.status+" "+String(response.message||response.name||"").replace(/[\\w.+-]+@[\\w.-]+/g,"[email]").slice(0,220));continue;}
      await prisma.ownerNotificationLog.upsert({where:{id:key},update:{},create:{id:key,kind:"CHECKOUT_RECOVERY",referenceId:d.id,recipientEmail:user.email,emailOk:true,summary:campaign+" "+response.id}});
      results.push("sent");
    } catch(e){results.push(e instanceof Error ? e.name+" "+e.message.replace(/https?:\S+|[\w.-]+@[\w.-]+|[a-zA-Z0-9_]{20,}/g,"…").slice(0,130):"error");}
  }
  return Response.json({results});
}


import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req){
  const { lineItems } = await req.json();
  const session = await stripe.checkout.sessions.create({
    mode:"payment",
    line_items: lineItems,
    success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/`, // go back to catalog
  });
  return new Response(JSON.stringify({ url: session.url }), { headers:{ "Content-Type":"application/json" }});
}

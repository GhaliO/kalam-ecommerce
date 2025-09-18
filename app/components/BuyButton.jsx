"use client";
import { loadStripe } from "@stripe/stripe-js";

export default function BuyButton({ priceId }) {
  const handleClick = async () => {
    try {
      // Call the API route (must be /api/checkout)
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Checkout error:", text);
        alert("Could not start checkout. Please try again.");
        return;
      }

      const session = await res.json();

      const stripe = await loadStripe(
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
      );
      if (!stripe) {
        alert("Stripe failed to load. Check your publishable key.");
        return;
      }

      await stripe.redirectToCheckout({ sessionId: session.id });
    } catch (e) {
      console.error(e);
      alert("Something went wrong launching checkout.");
    }
  };

  return (
    <button onClick={handleClick} className="btn">
      Order
    </button>
  );
}

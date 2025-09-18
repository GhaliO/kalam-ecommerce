"use client";
export default function BuyButton({ priceId }) {
  const buy = async () => {
    const r = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lineItems: [{ price: priceId, quantity: 1 }] }),
    });
    const { url, error } = await r.json();
    if (error) return alert(error);
    window.location.href = url;
  };
  return <button className="btn" onClick={buy}>Order</button>;
}

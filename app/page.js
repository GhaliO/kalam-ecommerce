import Stripe from "stripe";
import ProductCard from "./components/ProductCard";

export default async function Home() {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  const prices = await stripe.prices.list({
    active: true,
    expand: ["data.product"],
    limit: 50,
  });

  const items = prices.data.filter(p => !p.recurring && p.currency === "eur");

  return (
    <main className="container">
      {/* Section label */}
      <div className="subhead">
        <h2>All Products</h2>
      </div>

      {/* Product grid */}
      <section className="cards">
        {items.map(p => <ProductCard key={p.id} price={p} />)}
      </section>

      {/* Centered footer with quote */}
      <footer className="site-footer">
        <p>Kalam is where we dream big </p>
        <p>
          Follow us on Instagram:{" "}
          <a href="https://instagram.com/kalamklo" target="_blank" rel="noreferrer">
            @kalamklo
          </a>
        </p>
        <p className="notice">Secure checkout powered by Stripe.</p>
      </footer>
    </main>
  );
}

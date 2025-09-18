import Image from "next/image";
import BuyButton from "./BuyButton";

function eur(cents) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format((cents ?? 0) / 100);
}

export default function ProductCard({ price }) {
  const product = price.product;
  const img = product?.images?.[0] || null;

  return (
    <article className="card">
      <div className="thumb">
        {img ? (
          <Image
            src={img}
            alt={product.name}
            width={600}
            height={600}
            className="thumb-img"
            sizes="(max-width: 640px) 100vw, 25vw"
          />
        ) : (
          <div className="thumb-fallback">No image</div>
        )}
      </div>

      <div className="card-body">
        <div className="top">
          <h3 className="title">{product.name}</h3>
          {product.description && (
            <p className="desc">{product.description}</p>
          )}
        </div>

        <div>
          <div className="price">{eur(price.unit_amount)}</div>
          <BuyButton priceId={price.id} />
        </div>
      </div>
    </article>
  );
}

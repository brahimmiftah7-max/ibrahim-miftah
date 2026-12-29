function ProductCard({ product }) {
  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p>
        <strong>Description :</strong> {product.description}
      </p>
      <p>
        <strong>Prix :</strong> {product.price} DH
      </p>
      <button>Voir le produit</button>
    </article>
  );
}
export default ProductCard;
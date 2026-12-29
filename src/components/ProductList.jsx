import ProductCard from "./ProductCard";
function ProductList() {
  const products = [
    {
      id: 1,
      name: "Ordinateur",
      description: "Dell Laptop",
      price: 5000
    },
    {
      id: 2,
      name: "Telephone",
      description: "Samsung",
      price: 3000
    },
    {
      id: 3,
      name: "Casque",
      description: "Casque Bluetooth",
      price: 500
    }
  ];
  return (
    <section id="products">
      <h2>Nos Produits ({products.length})</h2>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
export default ProductList;
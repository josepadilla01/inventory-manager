import React from "react";
import { getProducts, type Product } from "../../services/productService";

const ProductPage: React.FC = () => {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Ignore results from this request after the effect is cleaned up.
    let ignore = false;

    getProducts()
      .then((data) => {
        if (!ignore) setProducts(data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        if (!ignore) setError("Unable to load products. Please try again.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      // This prevents state updates but does not cancel the request.
      ignore = true;
    };
  }, []);

  return (
    <div>
      {loading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} ({product.quantity})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductPage;

import { useState } from "react";
import "./HomePage.css";
import Sidebar from "../sidebar/Sidebar";

const actionButtons = [
  { label: "Add", disabled: false },
  { label: "Delete", disabled: true },
];

const HomePage = () => {
  const [showAddProduct, setShowAddProduct] = useState(false);

  return (
    <main className="home-page">
      <header className="home-page__header">
        <h1>Inventory System</h1>
      </header>
      <div className="home-page__layout">
        <Sidebar />
        <section className="home-page__content" aria-label="Page content">
          <h2>Products</h2>
          <div className="home-page__actions">
            <ul style={{ listStyle: "none" }}>
              {actionButtons.map(({ label, disabled }) => (
                <li key={label}>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={label === "Add" ? () => setShowAddProduct(true) : undefined}
                    aria-expanded={label === "Add" ? showAddProduct : undefined}
                    aria-controls={label === "Add" && showAddProduct ? "add-product" : undefined}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {showAddProduct && (
            <section id="add-product" className="home-page__add-product" aria-labelledby="add-product-heading">
              <h3 id="add-product-heading">Add Product</h3>
              <label htmlFor="product-name">Product name</label>
              <input id="product-name" type="text" />
              <label htmlFor="product-quantity">Quantity</label>
              <input id="product-quantity" type="number" min="0" step="1" />
            </section>
          )}
          <p>Saving and deleting products are not available yet.</p>
        </section>
      </div>
    </main>
  );
};

export default HomePage;

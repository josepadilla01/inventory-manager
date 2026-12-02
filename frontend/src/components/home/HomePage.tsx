import { useState } from "react";
import type { FormEvent } from "react";
import "./HomePage.css";
import Sidebar from "../sidebar/Sidebar";
import { addProduct } from "../../services/productService";

const actionButtons = [
  { label: "Add", disabled: false },
  { label: "Delete", disabled: true },
];

const HomePage = () => {
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const parsedQuantity = Number(quantity);
    if (!trimmedName || quantity === "" || !Number.isInteger(parsedQuantity) || parsedQuantity < 0 || parsedQuantity > 2147483647) {
      setMessage("");
      setError("Enter a product name and a whole number quantity between 0 and 2147483647.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    try {
      await addProduct({ name: trimmedName, quantity: parsedQuantity });
      setName("");
      setQuantity("");
      setMessage("Product saved successfully.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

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
                    onClick={
                      label === "Add"
                        ? () => setShowAddProduct(true)
                        : undefined
                    }
                    aria-expanded={label === "Add" ? showAddProduct : undefined}
                    aria-controls={
                      label === "Add" && showAddProduct
                        ? "add-product"
                        : undefined
                    }
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {showAddProduct && (
            <form
              id="add-product"
              className="home-page__add-product"
              aria-labelledby="add-product-heading"
              onSubmit={handleSave}
            >
              <h3 id="add-product-heading">Add Product</h3>
              <label htmlFor="product-name">Product name</label>
              <input id="product-name" type="text" maxLength={255} required disabled={saving} value={name} onChange={(event) => setName(event.target.value)} />
              <label htmlFor="product-quantity">Quantity</label>
              <input id="product-quantity" type="number" min="0" max="2147483647" step="1" required disabled={saving} value={quantity} onChange={(event) => setQuantity(event.target.value)} />
              <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
              {error && <p role="alert">{error}</p>}
              {message && <p role="status">{message}</p>}
            </form>
          )}
        </section>
      </div>
    </main>
  );
};

export default HomePage;

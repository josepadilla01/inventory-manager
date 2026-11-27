export interface Product {
  name: string;
  quantity: number;
}

export async function addProduct(product: Product): Promise<Product> {
  const response = await fetch("http://localhost:8080/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error(`Failed to add product (HTTP ${response.status})`);
  }

  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    result === null ||
    !("name" in result) ||
    typeof result.name !== "string" ||
    !("quantity" in result) ||
    typeof result.quantity !== "number" ||
    !Number.isFinite(result.quantity)
  ) {
    throw new Error("Invalid product response from server");
  }

  return { ...result, name: result.name, quantity: result.quantity };
}

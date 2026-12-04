export interface NewProduct {
  name: string;
  quantity: number;
}

export interface Product extends NewProduct {
  id: number;
}

export async function addProduct(product: NewProduct): Promise<Product> {
  const response = await fetch("/api/products/add", {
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
    !("id" in result) ||
    typeof result.id !== "number" ||
    !("name" in result) ||
    typeof result.name !== "string" ||
    !("quantity" in result) ||
    typeof result.quantity !== "number" ||
    !Number.isFinite(result.quantity)
  ) {
    throw new Error("Invalid product response from server");
  }

  return { id: result.id, name: result.name, quantity: result.quantity };
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch("/api/products/all");
  if (!response.ok) {
    throw new Error(`Failed to fetch products (HTTP ${response.status})`);
  }

  const result: unknown = await response.json();
  if (!Array.isArray(result)) {
    throw new Error("Invalid products response from server");
  }

  return result.map((item) => {
    if (
      typeof item !== "object" ||
      item === null ||
      !("id" in item) ||
      typeof item.id !== "number" ||
      !("name" in item) ||
      typeof item.name !== "string" ||
      !("quantity" in item) ||
      typeof item.quantity !== "number" ||
      !Number.isFinite(item.quantity)
    ) {
      throw new Error("Invalid product item in response");
    }
    return { id: item.id, name: item.name, quantity: item.quantity };
  });
}

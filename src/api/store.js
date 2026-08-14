const BASE_URL = "https://fakestoreapi.com";

export async function fetchProducts(category) {
  const url = category
    ? `${BASE_URL}/products/category/${category}`
    : `${BASE_URL}/products`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not load products");
  return response.json();
}

export async function fetchProductById(id) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error("Could not load this product");
  return response.json();
}

export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) throw new Error("Could not load categories");
  return response.json();
}

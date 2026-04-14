import headerToken from "@/lib/headersToken";

export async function getAllProducts() {
  try {
    const headers = await headerToken();

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data = await res.json();

    if (!data?.payload) return [];

    const normalizedProducts = data.payload.map((p) => ({
      productId: p.productId,
      productName: p.name,
      price: p.price,
      imageUrl: p.imageUrl,
      description: p.description,
      star: p.star ?? 0,
      categoryId: p.categoryId,
    }));

    return normalizedProducts;
  } catch (error) {
    console.log("Product fetch error: ", error);
    return [];
  }
}

export async function createProductService(product) {
  try {
    const headers = await headerToken();

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
      method: "POST",
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    const data = await res.json();

    if (!res.ok) return null;

    return data;
  } catch (error) {
    console.log("Create product error:", error);
    return null;
  }
}

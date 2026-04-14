// GET PRODUCTS
export async function getAllProducts(token) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
        Authorization: `Bearer ${token}`, // 🔥 IMPORTANT
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.log("FETCH FAILED:", res.status);
      return [];
    }

    const data = await res.json();

    if (!data?.payload) return [];

    return data.payload.map((p) => ({
      productId: p.productId,
      productName: p.name,
      price: Number(p.price) || 0,
      imageUrl: p.imageUrl,
      description: p.description,
      star: p.star ?? 0,
      categoryId: p.categoryId,
    }));
  } catch (error) {
    console.log("Product fetch error:", error);
    return [];
  }
}

// CREATE PRODUCT
export async function createProductService(product, token) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(product),
    });

    const data = await res.json();

    console.log("CREATE STATUS:", res.status);
    console.log("CREATE DATA:", data);

    if (!res.ok) {
      throw new Error(data?.message || "Create failed");
    }

    return data;
  } catch (error) {
    console.log("Create product error:", error);
    return null;
  }
}

// DELETE PRODUCT
export async function deleteProductService(id, token) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!res.ok) {
      console.log("DELETE FAILED:", res.status);
      return false;
    }

    return true;
  } catch (error) {
    console.log("Delete error:", error);
    return false;
  }
}

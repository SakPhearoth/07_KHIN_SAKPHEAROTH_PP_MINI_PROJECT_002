export async function getAllCategories(token) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/categories`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (!res.ok || !data?.payload) return [];

    return data.payload;
  } catch (error) {
    console.log("Category fetch error:", error);
    return [];
  }
}
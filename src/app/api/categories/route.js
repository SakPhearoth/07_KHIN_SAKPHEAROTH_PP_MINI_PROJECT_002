import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/categories`,
      {
        headers: {
          Authorization: `Bearer ${session?.user?.token}`,
          Accept: "*/*",
        },
        cache: "no-store",
      }
    );

    const data = await res.json();

    return Response.json(data);
  } catch (error) {
    return Response.json(
      { message: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}
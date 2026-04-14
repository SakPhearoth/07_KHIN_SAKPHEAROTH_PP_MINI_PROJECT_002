"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function FooterProtectedLink() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const handleClick = () => {
    if (status === "loading") return;

    if (!session) {
      router.push("/login");
    } else {
      router.push("/products");
    }
  };

  return (
    <button onClick={handleClick} className="hover:text-gray-900 text-left">
      All products
    </button>
  );
}

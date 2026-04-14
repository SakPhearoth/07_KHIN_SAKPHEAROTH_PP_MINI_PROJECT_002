import { auth } from "@/auth";

const headerToken = async () => {
  const session = await auth();

  console.log("SESSION IN HEADER:", session);

  return {
    "Content-Type": "application/json",
    Accept: "*/*",
    Authorization: `Bearer ${session?.user?.token}`,
  };
};

export default headerToken;
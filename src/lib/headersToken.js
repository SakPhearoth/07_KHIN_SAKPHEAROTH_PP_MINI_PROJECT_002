import { auth } from "@/auth";

const headerToken = async () => {
  const session = await auth();

  console.log("SESSION:", session);

  return {
    "Content-Type": "application/json",
    Accept: "*/*",
    Authorization: "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJzYWtwaGVhcm90aGtoaW5AZXhhbXBsZS5jb20iLCJpYXQiOjE3NzYxMzExNzUsImV4cCI6MTc3NjE0OTE3NX0.VcJxnQuTKFbpSVpKzS1CplBIqKhKjOZ0pMDPumjsTiI",
  };
};

export default headerToken;

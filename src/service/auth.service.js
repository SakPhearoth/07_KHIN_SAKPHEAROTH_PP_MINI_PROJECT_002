export async function loginService(req) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/auths/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
      },
      body: JSON.stringify({
        email: req.email,
        password: req.password,
      }),
    });

    console.log("STATUS:", res.status);

    if (!res.ok) {
      return null;
    }

    const loggedUser = await res.json();

    console.log("API RESPONSE:", loggedUser);

    return loggedUser;
  } catch (error) {
    console.log("something is error", error);
    return null;
  }
}

export async function registerService(data) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/auths/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "*/*",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await res.json();

    if (!res.ok) return null;

    return result;
  } catch (error) {
    console.log("Register error:", error);
    return null;
  }
}

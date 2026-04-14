import NextAuth from "next-auth";
import { loginService } from "./service/auth.service";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        try {
          const res = await loginService(credentials);

          console.log("this is user in auth :", res);

          if (!res || !res.payload?.token) return null;

          return {
            id: res.payload.token,
            email: credentials.email,
            token: res.payload.token,
          };
        } catch (error) {
          console.error("Internal Auth Error:", error);
          return null;
        }
      },
    }),
  ],
  secret: process.env.BETTER_AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.user = user;
      }
      console.log("JWT TOKEN:", token); 
      return token;
    },

    session: async ({ session, token }) => {
      session.user = token.user;
      console.log("SESSION BUILT:", session); 
      return session;
    },
  },
});

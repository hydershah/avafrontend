import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: DefaultSession["user"] & {
      role?: string;
      specialization?: string;
    };
  }
}

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  secret: process.env.NEXTAUTH_SECRET ?? "dev-secret",
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;

        const allowedEmail = process.env.AUTH_USER_EMAIL || "co@example.com";
        const allowedPassword = process.env.AUTH_USER_PASSWORD || "co-demo";
        const role = process.env.AUTH_USER_ROLE || "compliance_officer";
        const specialization = process.env.AUTH_USER_SPECIALIZATION || "VARA";

        if (email === allowedEmail && password === allowedPassword) {
          return {
            id: email,
            email,
            name: "Compliance Officer",
            role,
            specialization,
          } satisfies {
            id: string;
            email: string;
            name: string;
            role: string;
            specialization: string;
          };
        }
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        (token as unknown as { role?: string }).role = (user as {
          role?: string;
        }).role;
        (token as unknown as { specialization?: string }).specialization = (
          user as { specialization?: string }
        ).specialization;
      }
      return token;
    },
    async session({ session, token }) {
      const role = (token as unknown as { role?: string }).role;
      const specialization = (
        token as unknown as { specialization?: string }
      ).specialization;
      session.user = {
        ...session.user,
        role,
        specialization,
      } as typeof session.user & { role?: string; specialization?: string };
      return session;
    },
  },
  pages: {
    signIn: "/signin",
  },
});



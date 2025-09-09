import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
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
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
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

        // Admin/Demo credentials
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
    async signIn({ user, account, profile }) {
      // For Google OAuth, check if user is authorized
      if (account?.provider === "google") {
        const authorizedEmails = process.env.AUTHORIZED_EMAILS?.split(",") || [];
        const authorizedDomains = process.env.AUTHORIZED_DOMAINS?.split(",") || [];
        
        if (user.email) {
          // Check specific emails
          if (authorizedEmails.includes(user.email)) {
            return true;
          }
          
          // Check authorized domains
          const emailDomain = user.email.split("@")[1];
          if (authorizedDomains.includes(emailDomain)) {
            return true;
          }
        }
        
        // For development, allow all Google users
        if (process.env.NODE_ENV === "development") {
          return true;
        }
        
        return false;
      }
      
      // Allow credentials provider (handled in authorize function)
      return true;
    },
    async jwt({ token, user, account }) {
      if (user) {
        // For Google OAuth users, assign default role and specialization
        if (account?.provider === "google") {
          (token as unknown as { role?: string }).role = "compliance_officer";
          (token as unknown as { specialization?: string }).specialization = "VARA";
        } else {
          // For credentials users, use provided role and specialization
          (token as unknown as { role?: string }).role = (user as {
            role?: string;
          }).role;
          (token as unknown as { specialization?: string }).specialization = (
            user as { specialization?: string }
          ).specialization;
        }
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



import type { NextAuthOptions } from "next-auth";
import GoogleProvider  from "next-auth/providers/google";
import CredentialsProvider  from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import User from "@/models/user";
import { connectDB } from "@/lib/db";

const authSecret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider ({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    CredentialsProvider({
        id: "credentials",
        name: "Credentials",
        credentials: {
            email: {
                label: "Email",
                type: "email",
                placeholder: "Enter your email",
            },
            password: {
                label: "Password",
                type: "password",
                placeholder: "Enter your password",
            },
        },

      async authorize(credentials) {
        await connectDB();
        try {
          if (!credentials?.email || !credentials?.password) {
            throw new Error("Email and password are required");
          }

          const email = credentials.email as string;
          const password = credentials.password as string;

          const user = await User.findOne({ email });

          if (!user) {
            throw new Error("User not found");
          }

          if (user.provider === "google") {
            throw new Error(
              "This account was created using Google Login"
            );
          }

          const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
          );

          if (!isPasswordCorrect) {
            throw new Error("Invalid password");
          }

          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            image: user.image,
          };
        } catch (error) {
          throw new Error((error as Error).message);
        }
      },
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      try {
        await connectDB();

        if (account?.provider === "google") {
          if (!user.email) {
            return false;
          }

          const existingUser = await User.findOne({ email: user.email });

          if (existingUser) {
            if (existingUser.provider !== "google") {
              return false;
            }

            user.id = existingUser._id.toString();
          } else {
            const newUser = await User.create({
              name: user.name,
              email: user.email,
              image: user.image,
              provider: "google",
            });

            user.id = newUser._id.toString();
          }
        }

        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
      }

      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
      } 

      return session;
    },
  },

  session: {
    strategy: "jwt",
  },

  secret: authSecret,

  pages: {
    signIn: "/sign-in",
  },
};

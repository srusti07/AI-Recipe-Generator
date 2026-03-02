import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            role: string;
            tier: string;
        } & DefaultSession["user"]
    }

    interface User {
        role: string;
        tier: string;
    }
}

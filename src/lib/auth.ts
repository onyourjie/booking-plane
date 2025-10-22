import { Lucia } from "lucia";
import { PrismaAdapter } from "@lucia-auth/adapter-prisma";
import prisma from "../../lib/prisma";
import { RoleUser } from "@/generated/prisma";

declare module "lucia" {
    interface Register {
        Lucia: typeof lucia;
        DatabaseUserAttributes: {
            name: string;
            email: string;
            role: RoleUser;
            passport: string | null;
        };
    }
}

const adapter = new PrismaAdapter(prisma.session, prisma.user);

export const lucia = new Lucia(adapter, {
    sessionCookie: {
        expires: false,
        attributes: {
            secure: process.env.NODE_ENV === "production"
        }
    },
    getUserAttributes: (attributes) => ({
        name: attributes.name as string,
        email: attributes.email as string,
        role: attributes.role as RoleUser,
        passport: attributes.passport as string | null
    })
});
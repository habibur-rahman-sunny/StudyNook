import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.AUTH_DB_URL);
const db = client.db("study-nook");

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),


    //...other options
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        github: {
            // clientId: process.env.GITHUB_CLIENT_ID as string,
            // clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
    },
})
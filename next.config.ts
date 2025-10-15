import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    rewrites: async () => {
        return [
            {
                source: "/api/graphql",
                destination: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "http://localhost:3001/graphql",
            }
        ]
    }
};

export default nextConfig;

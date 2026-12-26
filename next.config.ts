import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseHostname =
  supabaseUrl === undefined ? undefined : new URL(supabaseUrl).hostname;

const nextConfig: NextConfig = {
  images: {
    remotePatterns:
      supabaseHostname === undefined
        ? []
        : [
            {
              protocol: "https",
              hostname: supabaseHostname,
              pathname: "/storage/v1/object/public/listing-images/**",
            },
          ],
  },
};

export default nextConfig;

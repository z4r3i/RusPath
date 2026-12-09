
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
<<<<<<< HEAD
  basePath: "/RusPath",
=======

  basePath:
    process.env.GITHUB_PAGES === "true"
      ? "/RusPath"
      : "",

>>>>>>> b0fbdd9 (Fix Tailwind CSS and Persian fonts)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

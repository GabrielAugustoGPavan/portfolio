import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // O layout raiz fica em [locale], então a 404 geral precisa de um arquivo próprio.
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        // Endereço em inglês divulgado na primeira versão do site.
        source: "/",
        has: [{ type: "query", key: "lang", value: "en" }],
        destination: "/en",
        permanent: false,
      },
      { source: "/", destination: "/pt", permanent: false },
    ];
  },
};

export default nextConfig;

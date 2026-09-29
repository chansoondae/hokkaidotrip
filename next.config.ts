import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 팀별 주소(/team3, /team4) 도입 전에 공유된 링크는 팀 선택 화면으로 보낸다.
  async redirects() {
    return [
      { source: "/day/:day", destination: "/", permanent: false },
      { source: "/info", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;

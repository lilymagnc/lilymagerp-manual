/** @type {import('next').NextConfig} */
const nextConfig = {
  // 이미지 최적화 설정
  images: {
    domains: ['firebasestorage.googleapis.com'], // Firebase Storage 도메인 허용
    formats: ['image/webp', 'image/avif'],
  },
  // 실험적 기능 활성화
  experimental: {
    appDir: true,
  },
  // 정적 파일 서빙 설정
  async rewrites() {
    return [
      {
        source: '/images/:path*',
        destination: '/public/images/:path*',
      },
    ];
  },
}

module.exports = nextConfig

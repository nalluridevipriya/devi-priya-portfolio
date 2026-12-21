/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { qualities: [75, 95] },
  async redirects() {
    return [
      ...[
        "/resume/pdf",
        "/api/resume-pdf",
        "/resume/devi-priya-nalluri-resume.pdf",
      ].map((source) => ({ source, destination: "/resume", permanent: false })),
      {
        source: "/work/campus-connect-onboarding/:path*",
        destination: "/work/healthcare-management-app/:path*",
        permanent: true,
      },
      {
        source: "/work/neighborly-pantry-flow",
        destination: "/work/arizona-science-center",
        permanent: true,
      },
      {
        source: "/work/focus-flow-habit-loop",
        destination: "/work/admin-dashboard-and-ad-management",
        permanent: true,
      },
    ]
  },
}

export default nextConfig

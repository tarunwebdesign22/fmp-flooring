const nextConfig = {
  htmlLimitedBots: /Googlebot|Google-InspectionTool|bingbot/i,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
     
     {
         protocol: "https",
         hostname: "cms.fmpflooring.com",
         pathname: "/uploads/**",
        },
      {
        protocol: "https",
        hostname: "fmpflooring.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
        pathname: "/avatar/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "51.81.221.49",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/estimate",
        destination: "/#estimate",
        permanent: false,
      },
      {
        source: "/homev2",
        destination: "/",
        permanent: true,
      },
      {
        source: "/bathroom-acrylic",
        destination: "/one-day-shower-remodel",
        permanent: true,
      },
      {
        source: "/bathroom-remodeling-tile-services",
        destination: "/custom-bathroom-remodel",
        permanent: true,
      },
      {
        source: "/flooring/closeout",
        destination: "/in-stock-specials",
        permanent: true,
      },
      {
        source: "/closeout",
        destination: "/in-stock-specials",
        permanent: true,
      },
      {
        source: "/carpet-broadloom",
        destination: "/broadloom-carpet",
        permanent: true,
      },
      {
        source: "/luxury-vinyl-plank",
        destination: "/lvp",
        permanent: true,
      },
      {
        source: "/flooring/vinyl-composition-tiles",
        destination: "/vct",
        permanent: true,
      },
      {
        source: "/flooring/vinyl-composition-tiles/",
        destination: "/vct",
        permanent: true,
      },
      {
        source: "/vinyl-composition-tiles",
        destination: "/vct",
        permanent: true,
      },
      {
        source: "/our-work/commercial",
        destination: "/commercial",
        permanent: true,
      },
      {
        source: "/commercial-projects",
        destination: "/commercial",
        permanent: true,
      },
      {
        source: "/our-work/commercial/:slug",
        destination: "/commercial/:slug",
        permanent: true,
      },
      {
        source: "/our-work/residential",
        destination: "/residential",
        permanent: true,
      },
      {
        source: "/our-work/residential/:slug",
        destination: "/residential/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

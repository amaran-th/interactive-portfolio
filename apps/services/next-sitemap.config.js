/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://lans-project.vercel.app",
  generateRobotsTxt: false,
  exclude: ["/robots.txt", "/category/*"], // 카테고리는 noindex
};

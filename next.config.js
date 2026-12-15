// GitHub Pages pe repo ke naam ke path se serve hota hai (username.github.io/repo-name)
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

module.exports = {
  output: "export",
  basePath,
  assetPrefix: basePath ? basePath + "/" : undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

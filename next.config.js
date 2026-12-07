const withNextIntl = require('next-intl/plugin')();

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['assets.aceternity.com'],
    },
    webpack(config) {
        // SVGR: `import x.svg` devuelve un componente React; `import x.svg?url`, la URL.
        // Receta oficial: https://react-svgr.com/docs/next/
        const fileLoaderRule = config.module.rules.find((rule) => rule.test?.test?.('.svg'));

        config.module.rules.push(
            {
                ...fileLoaderRule,
                test: /\.svg$/i,
                resourceQuery: /url/,
            },
            {
                test: /\.svg$/i,
                issuer: fileLoaderRule.issuer,
                resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] },
                use: ['@svgr/webpack'],
            }
        );

        // La regla original de Next no debe volver a procesar los SVG.
        fileLoaderRule.exclude = /\.svg$/i;

        return config;
    },
};

module.exports = withNextIntl(nextConfig);

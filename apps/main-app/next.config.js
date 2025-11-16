// apps/main-app/next.config.js
const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } = require('next/constants');


const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer((phase) => {
    const isDev = phase === PHASE_DEVELOPMENT_SERVER;

    //Figure out how to set this at runtime vs harcoding here
    const enableAnalyze = process.env.ANALYZE === '1';
    const enableSourceMaps = process.env.SOURCE_MAPS === '1';
    const useTurbopackInDev = isDev && process.env.TURBO === '1';

    /** @type {import('next').NextConfig} */
    return {
        experimental: {
            // Opt‑in Turbopack for dev only; default to Webpack for stability.
            turbo: useTurbopackInDev,
        },

        // Faster, stable minification.
        swcMinify: true,

        // Off by default; opt‑in when debugging production: SOURCE_MAPS=1.
        productionBrowserSourceMaps: enableSourceMaps,

        // Small perf win at virtually no risk.
        optimizeFonts: true,

        // Only attach analyzer when explicitly requested: ANALYZE=1.
        webpack: (config, { dev, isServer }) => {
            if (!dev && !isServer && enableAnalyze) {
                const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
                config.plugins.push(
                    new BundleAnalyzerPlugin({
                        analyzerMode: 'static',
                        openAnalyzer: false,
                        reportFilename: 'bundle-report.html',
                        generateStatsFile: true,
                    })
                );
            }
            return config;
        },

        // Speed up builds; run ESLint separately in CI.
        eslint: {
            ignoreDuringBuilds: true,
        },

        // Keep type safety to protect stability.
        typescript: {
            ignoreBuildErrors: false,
        },
    };
});

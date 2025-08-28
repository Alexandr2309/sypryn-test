import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill';
import nodePolyfills from 'rollup-plugin-polyfill-node';
import vitePluginSvgr from "vite-plugin-svgr";
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vitePluginSvgr(),
        react(),
    ],
    base: '/',
    server: {
        port: 3000,
        open: true,
        host: true,
        proxy: {
            '/api': {
                target: 'https://app-dev.filemarket.xyz/',
                changeOrigin: true,
            },
        },
    },
    // Options below are required for local development. It provides buffer polyfills
    optimizeDeps: {
        esbuildOptions: {
            // Node.js global to browser globalThis
            define: {
                global: 'globalThis'
            },
            // Enable esbuild polyfill plugins
            plugins: [
                NodeGlobalsPolyfillPlugin({
                    buffer: true
                })
            ]
        }
    },
    // Options below are required for production development. It provides node polyfills
    build: {
        rollupOptions: {
            plugins: [
                nodePolyfills()
            ]
        }
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src/"),
        }
    },
    publicDir: './public',
    css: {
        preprocessorOptions: {
            scss: {
                silenceDeprecations: ['legacy-js-api'],
                additionalData: '@use "@/shared/styles/app.scss" as *;',
            },
        },
    },
});

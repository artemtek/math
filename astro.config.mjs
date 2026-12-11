// @ts-check
import { defineConfig } from 'astro/config';

const repository = 'math';
const siteBase = process.env.SITE_BASE ?? '/';
const site =
	process.env.SITE_URL ??
	(siteBase === '/' ? 'http://127.0.0.1:8080' : `https://artemtek.github.io/${repository}`);

// https://astro.build/config
export default defineConfig({
	site,
	base: siteBase,
	build: {
		format: 'file',
	},
	compressHTML: true,
	server: {
		host: true,
		port: 8080,
		allowedHosts: true,
		watch: {
			// Generated tasks stay as they were when the server started.
			// Editing app code must not reload or rewrite them mid-test.
			ignored: ["**/src/data/skills/**", "**/src/data/catalog.json", "**/src/data/curriculum.json"],
		},
	},
});

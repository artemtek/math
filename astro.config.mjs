// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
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

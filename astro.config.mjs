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
	},
});

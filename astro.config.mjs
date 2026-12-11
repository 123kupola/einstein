// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
	site: 'https://einstein.smilepowered.org',
	compressHTML: true,
	redirects: {
		'/overview/why-one-tile': '/',
		'/diy/printable-templates': '/#methods',
		'/diy/wooden-ruler-mold': '/#methods',
		'/diy/pin-jig-and-laying': '/#methods',
		'/school-3d/brick-multimaterial-kit': '/#bricks',
		'/domes/123kupola-architecture': '/',
		'/lab/falsification-experiments': '/',
		'/support/front-seat-roadmap': '/',
	},
});

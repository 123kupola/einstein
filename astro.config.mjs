// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://einstein.smilepowered.org',
	vite: {
		build: {
			rollupOptions: {
				onwarn(warning, warn) {
					if (
						warning.code === 'MODULE_LEVEL_DIRECTIVE' ||
						warning.message?.includes('use astro:head-inject')
					) {
						return;
					}
					warn(warning);
				},
			},
		},
	},
	integrations: [
		starlight({
			title: 'ein·stein · Only 1 Tile',
			tagline:
				'One 13-sided shape (German ein Stein = "one stone"). Zero repetition. Open-source DIY molds, classroom brick kits, and 123kupola geodesic dome floors.',
			favicon: '/favicon.svg',
			logo: {
				src: './src/assets/einstein-hat-logo.svg',
				alt: 'Exact 13-sided einstein Hat monotile logo',
			},
			customCss: ['./src/styles/custom.css'],
			components: {
				Footer: './src/components/Footer.astro',
			},
			social: [
				{
					icon: 'github',
					label: 'Open Commons Repo',
					href: 'https://github.com/samob/only-1-tile',
				},
				{
					icon: 'heart',
					label: 'Support & Front-Seat',
					href: 'https://github.com/sponsors/samob',
				},
			],
			sidebar: [
				{
					label: 'Start Here',
					items: [
						{
							label: 'Why Ein Stein (Samo ena) & TRL Truth',
							slug: 'overview/why-one-tile',
						},
					],
				},
				{
					label: 'DIY Workshop (100% Free)',
					items: [
						{
							label: '1:1 Printable A4 & CNC Templates',
							slug: 'diy/printable-templates',
						},
						{
							label: '2-Hole Wooden Ruler & 30°/45° Mold Walls',
							slug: 'diy/wooden-ruler-mold',
						},
						{
							label: '105 mm Pin-Jig, Liquid WPC & Laying',
							slug: 'diy/pin-jig-and-laying',
						},
					],
				},
				{
					label: 'Schools & 3D Printing (8 mm)',
					items: [
						{
							label: '8.00 mm Brick & TPU V-Groove Kit',
							slug: 'school-3d/brick-multimaterial-kit',
						},
					],
				},
				{
					label: '123kupola Geodesic Domes',
					items: [
						{
							label: '12 m 3V Dome Floors, Seals & Glass R&D',
							slug: 'domes/123kupola-architecture',
						},
					],
				},
				{
					label: 'Open Falsification Lab',
					items: [
						{
							label: 'Break-It-Fast Tests & 3D/4D Geometry',
							slug: 'lab/falsification-experiments',
						},
					],
				},
				{
					label: 'Support & Front-Seat Roadmap',
					items: [
						{
							label: 'Honest Economics & Founding Front-Seat',
							slug: 'support/front-seat-roadmap',
							badge: { text: 'Open Window', variant: 'tip' },
						},
					],
				},
			],
		}),
	],
});

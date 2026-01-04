import type { TSiteData, TtwitterMetaData, TMetadataIcons } from "@/types";

// edit the webmanifest file in /public to change the name, short_name, and icons in android
// in webmanifest, theme_color is the color of the app icon's background and
export const siteData: TSiteData = {
	favicon: "/favicon.svg", // .svg / .ico / .png
	name: "LumenScreen - Turn monitors into studio lighting",
	shortName: "LumenScreen",
	publisher: "lumenscreen.vercel.app",
	baseUrl: import.meta.env.SITE, // make sure to change the link in astro.config.mjs
	description:
		"LumenScreen is a tool that turns monitors into studio lighting",
	ogImage: { src: "/ogImage.webp", alt: "LumenScreen", width: 1200, height: 630 },
	metadata_color: {
		light: "#3A86FF",
		dark: "#3A86FF",
	},
	author: {
		name: "Ard Astroid",
		url: "https://github.com/ardzero/",
	},
	keywords: [
		"LumenScreen",
		"Studio Lighting",
		"Monitor Lighting",
		"Screen Lighting",
		"Studio Lighting",
		"Monitor Lighting",
		"Screen Lighting",
		"Studio Lighting",
		"Monitor Lighting",
		"React",
		"Tailwind CSS",
		"Bun",
	],

	robotsDefault: "index, follow", // { index: false, follow: false }
};

// these are defaults may get overwrited in specific routes
export const twitterMetaData: TtwitterMetaData = {
	card: "summary_large_image",
	title: siteData.name,
	description: siteData.description,
	image: siteData.ogImage.src,
	creator: "@darkidop", //twitter username of author
};

// By default, it uses the favicon mentioned at the top
export const icons: TMetadataIcons = {
	icon: siteData.favicon, // "/favicon.svg",
	shortcut: siteData.favicon, // "/favicon-16x16.png",
	apple: siteData.favicon, // "/apple-touch-icon.png",
};

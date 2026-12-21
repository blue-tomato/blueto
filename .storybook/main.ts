import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import { config as viteConfig } from "../vite.config.ts";

const config: StorybookConfig = {
	addons: ["@storybook/addon-links", "@storybook/addon-docs"],
	framework: {
		name: "@storybook/react-vite",
		options: { builder: { viteConfigPath: null } },
	},
	staticDirs: [{ from: "./favicon.svg", to: "/favicon.svg" }],
	stories: ["../src/**/*.stories.@(ts|tsx)"],
	viteFinal: (storybookViteConfig) => mergeConfig(storybookViteConfig, viteConfig),
};

export default config;

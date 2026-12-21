import { resolve } from "node:path";
import libAssetsPlugin from "@laynezh/vite-plugin-lib-assets";
import dts from "unplugin-dts/vite";
import { defineConfig, mergeConfig, type UserConfig } from "vite";
import { externalizeDeps } from "vite-plugin-externalize-deps";
import { viteStaticCopy } from "vite-plugin-static-copy";

const sourceDirectory = resolve(import.meta.dirname, "src");

const config: UserConfig = {
	css: { modules: { localsConvention: "camelCase" } },
	resolve: {
		alias: {
			"@": sourceDirectory,
		},
	},
};

export default defineConfig(
	mergeConfig(config, {
		build: {
			lib: {
				entry: resolve(sourceDirectory, "index.ts"),
				formats: ["es"],
			},
			outDir: "lib",
		},
		plugins: [
			dts({ bundleTypes: true }),
			externalizeDeps({ deps: false }),
			libAssetsPlugin({
				outputPath: (_url, resourcePath) =>
					`assets/${resourcePath.replace(sourceDirectory, "").slice(1).split("/").slice(0, -1).join("/")}`,
			}),
			viteStaticCopy({
				structured: true,
				targets: [
					{
						dest: "",
						src: "index.module.scss",
					},
					{
						dest: "",
						src: "src/index.module.scss",
					},
					{
						dest: "",
						src: "src/foundations/**/*.scss",
					},
				],
			}),
		],
	}),
);

export { config };

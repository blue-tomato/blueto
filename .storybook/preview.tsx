import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/600.css";
import "@fontsource/open-sans/700.css";
import "@fontsource/open-sans/800.css";
import type { Preview } from "@storybook/react-vite";
import "./preview.scss";
import { light } from "./theme.ts";

const preview: Preview = {
	parameters: {
		docs: { theme: light },
		layout: "padded",
	},
	tags: ["autodocs"],
};

export default preview;

import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-700.css";
import { addons } from "storybook/manager-api";
import { dark, light } from "./theme.ts";

addons.setConfig({
	sidebar: { showRoots: false },
	theme: matchMedia("(prefers-color-scheme: dark)").matches ? dark : light,
});

const brandTitle = () => {
	const title = document.title.replace(/(^| ⋅ )Storybook$/, "$1BLUETO");

	if (title !== document.title) document.title = title;
};

new MutationObserver(brandTitle).observe(document.head, { characterData: true, childList: true, subtree: true });
brandTitle();

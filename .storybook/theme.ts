import { create } from "storybook/theming/create";
import logo from "../logo.png";
import logoDark from "./logo-dark.png";

const blue1 = "#2d69aa";
const fontBase = '"Open Sans", Helvetica, Arial, sans-serif';

export const dark = create({
	base: "dark",
	brandImage: logoDark,
	brandTitle: "BLUETO",
	colorPrimary: blue1,
	colorSecondary: blue1,
	fontBase,
});

export const light = create({
	appBg: "#ffffff",
	appBorderColor: "#cccccc",
	base: "light",
	brandImage: logo,
	brandTitle: "BLUETO",
	colorPrimary: blue1,
	colorSecondary: blue1,
	fontBase,
	textColor: "#333333",
});

import { Dropdown } from "@/components";
import type { StoryMeta } from "@/types";
import styles from "./Dropdown.stories.module.scss";

const options = [
	{ label: "Relevanz", value: "relevance" },
	{ label: "Neuheiten", value: "newest" },
	{ label: "Preis aufsteigend", value: "price-ascending" },
	{ label: "Preis absteigend", value: "price-descending" },
];

const Docs: StoryMeta<typeof Dropdown> = {
	title: "BLUETO/components/Dropdown",
	component: Dropdown,
	decorators: [
		(Story) => (
			<div className={styles.canvas}>
				<Story />
			</div>
		),
	],
	args: {
		disabled: false,
		icon: "functional.sortDefaultBlack",
		label: "Sortieren nach",
		options,
		size: "large",
	},
	argTypes: {
		icon: { control: false },
		label: {
			description: "Accessible name of the dropdown, shown as long as nothing is selected and no `placeholder` is set.",
		},
		options: { table: { disable: true } },
		placeholder: { description: "Text shown while nothing is selected. Defaults to `label`." },
		size: { control: "inline-radio", options: ["large", "small"] },
	},
	parameters: {
		links: {
			confluence: "FgSQow",
			figma: "rUIq4O2W7nCzofq3nFoURP/BLUETO-Components?node-id=2693-130",
		},
	},
};

const Default: StoryMeta<typeof Dropdown> = {};

const Disabled: StoryMeta<typeof Dropdown> = {
	args: { disabled: true },
};

const Preselected: StoryMeta<typeof Dropdown> = {
	args: { defaultValue: "newest" },
};

const Small: StoryMeta<typeof Dropdown> = {
	args: { size: "small" },
};

const WithoutIcon: StoryMeta<typeof Dropdown> = {
	args: { icon: undefined },
};

export default Docs;
export { Default, Disabled, Preselected, Small, WithoutIcon };

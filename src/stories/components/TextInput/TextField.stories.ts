import { TextField } from "@/components";
import type { StoryMeta } from "@/types";

const Docs: StoryMeta<typeof TextField> = {
	title: "components/TextInput/TextField",
	component: TextField,
	args: {
		error: undefined,
		helperText: "This is a helper text",
		label: "Label",
		optionalText: "(optional)",
		placeholder: "Placeholder",
		tooltip: "Tooltip",
	},
	argTypes: {
		error: { control: "text" },
		slots: { table: { disable: true } },
	},
	parameters: {
		links: {
			confluence: "jQDiNQ",
			figma: "rUIq4O2W7nCzofq3nFoURP/BLUETO-Components?node-id=826-37",
		},
	},
};

const Default: StoryMeta<typeof TextField> = {};

const WithError: StoryMeta<typeof TextField> = {
	args: {
		error: "This is a error text",
	},
};

const WithErrorAndNoText: StoryMeta<typeof TextField> = {
	args: {
		error: true,
	},
};

export default Docs;
export { Default, WithError, WithErrorAndNoText };

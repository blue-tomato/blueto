import { RadioButton } from "@/components";
import type { StoryMeta } from "@/types";
import styles from "./RadioButton.stories.module.scss";

const Docs: StoryMeta<typeof RadioButton> = {
	title: "BLUETO/components/RadioButton",
	render: (props) => (
		<form className={styles.wrapper}>
			<RadioButton name="radio-button" value="1" {...props} />
			<RadioButton name="radio-button" value="2" {...props} />
		</form>
	),
	args: {
		children: "RadioButton",
		error: undefined,
	},
	argTypes: {
		error: { control: "text" },
	},
	parameters: {
		links: {
			confluence: "sAAnL",
			figma: "rUIq4O2W7nCzofq3nFoURP/BLUETO-Components?node-id=167-126",
		},
	},
};

const Default: StoryMeta<typeof RadioButton> = {};

const WithError: StoryMeta<typeof RadioButton> = {
	args: {
		error: "Error",
	},
};

export default Docs;
export { Default, WithError };

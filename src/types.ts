import type { Meta } from "@storybook/react-vite";

type StoryMeta<T> = Meta<T> & {
	parameters?: {
		links?: {
			confluence?: string;
			figma?: string;
		};
	};
};

export type { StoryMeta };

import { useState } from "react";
import { Button, Skeleton } from "@/components";
import type { StoryMeta } from "@/types";
import styles from "./Skeleton.stories.module.scss";

const lengthDescription = "Accepts any CSS value: number (`200`), percentage (`50%`), or CSS unit (`10em`, `20rem`).";

const Docs: StoryMeta<typeof Skeleton> = {
	title: "BLUETO/components/Skeleton",
	component: Skeleton,
	args: {
		animation: "pulse",
		lines: 1,
		loaded: false,
		variant: "text",
	},
	argTypes: {
		animation: {
			control: "radio",
			options: ["none", "pulse", "wave"],
		},
		height: {
			control: "text",
			description: lengthDescription,
		},
		lines: {
			description: "Number of lines a text skeleton shows; the last one is shorter.",
		},
		variant: {
			control: "radio",
			options: ["circular", "rectangular", "text"],
		},
		width: {
			control: "text",
			description: lengthDescription,
		},
	},
	parameters: {
		links: {
			confluence: "BIHnOQ",
		},
	},
};

const Default: StoryMeta<typeof Skeleton> = {};

const Circular: StoryMeta<typeof Skeleton> = {
	args: {
		height: 64,
		variant: "circular",
		width: 64,
	},
};

const ProductTileSkeleton: StoryMeta<typeof Skeleton> = {
	render: (props) => (
		<div className={styles.section}>
			{[
				{ label: "Mobile", tiles: 4 },
				{ label: "Desktop", tiles: 8 },
			].map((layout) => (
				<div key={layout.label}>
					<div className={styles.label}>{layout.label}</div>
					<div className={layout.label === "Mobile" ? styles.gridMobile : styles.gridDesktop}>
						{Array.from({ length: layout.tiles }, (_, index) => index + 1).map((tile) => (
							<div key={tile} className={styles.productTile}>
								<Skeleton {...props} variant="rectangular" />
								<Skeleton {...props} variant="text" width="40%" />
								<Skeleton {...props} variant="text" />
								<Skeleton {...props} variant="text" width="30%" />
							</div>
						))}
					</div>
				</div>
			))}
		</div>
	),
};

const Rectangular: StoryMeta<typeof Skeleton> = {
	args: {
		height: 200,
		variant: "rectangular",
		width: 300,
	},
};

const TextLines: StoryMeta<typeof Skeleton> = {
	render: (props) => (
		<div className={styles.container}>
			<Skeleton {...props} />
		</div>
	),
	args: {
		lines: 3,
	},
};

const WaveAnimation: StoryMeta<typeof Skeleton> = {
	render: (props) => (
		<div className={styles.container}>
			<Skeleton {...props} />
		</div>
	),
	args: {
		animation: "wave",
		lines: 3,
	},
};

const WithContent: StoryMeta<typeof Skeleton> = {
	render: (props) => {
		const [loaded, setLoaded] = useState(false);

		return (
			<div className={styles.section}>
				<Button onClick={() => setLoaded(!loaded)} variant="secondary">
					{loaded ? "Reset" : "Simulate Load"}
				</Button>
				<div className={styles.tileWrapper}>
					<Skeleton animation={props.animation} loaded={loaded} variant="rectangular">
						<img
							alt="P-6 Logo Responsibili T-Shirt"
							className={styles.tileImage}
							src="https://images.blue-tomato.com/is/image/bluetomato/305499878_front.jpg-D72T_m4XYvxrHJ86-ueTb6DnUss/305499878+front+jpg.jpg?$tsl$&wid=662&hei=882&fit=crop%2C1"
						/>
					</Skeleton>
					<div className={styles.tileInfo}>
						<Skeleton animation={props.animation} loaded={loaded} variant="text" width="40%">
							<strong>Patagonia</strong>
						</Skeleton>
						<Skeleton animation={props.animation} loaded={loaded} variant="text">
							<span>P-6 Logo Responsibili T-Shirt</span>
						</Skeleton>
						<Skeleton animation={props.animation} loaded={loaded} variant="text" width="30%">
							<strong>&euro; 80,95</strong>
						</Skeleton>
					</div>
				</div>
			</div>
		);
	},
};

export default Docs;
export { Circular, Default, ProductTileSkeleton, Rectangular, TextLines, WaveAnimation, WithContent };

import { styles as tokens } from "@/index";
import styles from "./index.module.scss";

const spaces = Object.entries(tokens)
	.filter(([token]) => token.startsWith("space"))
	.map(([token, value]) => ({ name: `$space-${token.slice("space".length)}`, value }));

const SpacingStory = () => (
	<div className={styles.wrapper}>
		<div className={styles.header}>Spacing (click to copy)</div>

		{spaces.map((space) => (
			<button
				key={space.name}
				className={styles.button}
				onClick={() => {
					navigator.clipboard.writeText(space.name);
					alert(`Copied ${space.name} to clipboard!`);
				}}
				type="button"
			>
				<div className={styles.name}>{space.name}</div>
				<div className={styles.box} style={{ width: space.value }} />
			</button>
		))}
	</div>
);

export default SpacingStory;

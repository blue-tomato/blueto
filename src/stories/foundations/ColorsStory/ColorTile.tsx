import styles from "./ColorTile.module.scss";

type Props = {
	color: string;
	name: string;
};

const ColorTile = ({ color, name }: Props) => (
	<button
		className={styles.wrapper}
		onClick={() => {
			navigator.clipboard.writeText(name);
			alert(`Copied ${name} to clipboard!`);
		}}
		style={{ backgroundColor: color }}
		type="button"
	>
		{name}
		<br />({color.toUpperCase()})
	</button>
);

export default ColorTile;

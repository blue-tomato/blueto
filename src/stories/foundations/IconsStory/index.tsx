import { capitalize } from "es-toolkit";
import icons from "@/foundations/icons";
import Icon from "./Icon";
import styles from "./index.module.scss";

const IconsStory = () => (
	<div className={styles.wrapper}>
		<div className={styles.header}>Icons (click to copy the name)</div>

		{Object.entries(icons).map(([set, setIcons]) => (
			<div key={set} className={styles.set}>
				<div className={styles.subtitle}>{capitalize(set)}</div>

				<div className={styles.icons}>
					{Object.entries(setIcons).map(([name, src]) => (
						<Icon
							key={name}
							background={name.toLowerCase().includes("white") ? "dark" : "light"}
							name={`${set}.${name}`}
							onClick={() => {
								navigator.clipboard.writeText(`${set}.${name}`);
								alert(`Copied ${set}.${name} to clipboard!`);
							}}
							src={src}
						/>
					))}
				</div>
			</div>
		))}
	</div>
);

export default IconsStory;

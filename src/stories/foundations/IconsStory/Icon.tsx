import classNames from "classnames";
import styles from "./Icon.module.scss";

type Props = {
	background?: "dark" | "light";
	name: string;
	onClick: () => void;
	src: string;
};

const Icon = ({ background = "light", name, onClick, src }: Props) => (
	<button className={styles.wrapper} onClick={onClick} type="button">
		<span className={classNames(styles.image, background === "dark" && styles.dark)}>
			<img alt="" src={src} />
		</span>
		<span className={styles.name}>{name}</span>
	</button>
);

export default Icon;

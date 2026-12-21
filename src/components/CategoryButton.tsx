import classNames from "classnames";
import styles from "./CategoryButton.module.scss";

type Props = React.ComponentProps<"button"> & {
	active?: boolean;
	color?: "grey" | "white";
	size?: "large" | "small";
};

const CategoryButton = ({
	active = false,
	className,
	color = "white",
	size = "large",
	type = "button",
	...props
}: Props) => (
	<button
		aria-pressed={active}
		className={classNames(
			className,
			styles.button,
			color === "grey" && styles.grey,
			size === "small" && styles.small,
			active && styles.active,
		)}
		type={type}
		{...props}
	/>
);

export default CategoryButton;

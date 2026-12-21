import classNames from "classnames";
import styles from "./Color.module.scss";

type Props = React.ComponentProps<"button"> & {
	active?: boolean;
	color: string;
	label: string;
};

const Color = ({ active = false, className, color, label, style, ...props }: Props) => (
	<button
		aria-label={label}
		aria-pressed={active}
		className={classNames(className, styles.swatch, active && styles.active)}
		style={{ backgroundColor: color, ...style }}
		type="button"
		{...props}
	/>
);

export default Color;

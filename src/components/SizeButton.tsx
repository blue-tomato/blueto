import classNames from "classnames";
import Icon, { type IconPath } from "./Icon";
import styles from "./SizeButton.module.scss";

type Props = React.ComponentProps<"button"> & {
	active?: boolean;
	iconLeft?: IconPath;
	iconRight?: IconPath;
};

const SizeButton = ({
	active = false,
	children,
	className,
	disabled = false,
	iconLeft,
	iconRight,
	type = "button",
	...props
}: Props) => (
	<button
		aria-pressed={active}
		className={classNames(
			className,
			styles.button,
			(iconLeft || iconRight) && styles.withIcon,
			active && styles.active,
			disabled && styles.disabled,
			active && disabled && styles.activeDisabled,
		)}
		disabled={disabled}
		type={type}
		{...props}
	>
		{iconLeft && <Icon className={styles.icon} icon={iconLeft} />}
		{children}
		{iconRight && <Icon className={styles.icon} icon={iconRight} />}
	</button>
);

export default SizeButton;

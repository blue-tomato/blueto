import classNames from "classnames";
import styles from "./Button.module.scss";
import Icon, { type IconPath } from "./Icon";

type Props = React.ComponentProps<"button"> & {
	iconLeft?: IconPath | React.ReactElement;
	iconRight?: IconPath | React.ReactElement;
	loading?: boolean;
	variant?: "primary" | "secondary" | "secondary-white" | "tertiary" | "tertiary-transparent";
};

const renderIcon = (icon: IconPath | React.ReactElement | undefined) =>
	typeof icon === "string" ? <Icon className={styles.icon} icon={icon} /> : icon;

const Button = ({
	children,
	className,
	disabled = false,
	iconLeft,
	iconRight,
	loading = false,
	onClick,
	type = "button",
	variant = "primary",
	...props
}: Props) => (
	<button
		aria-busy={loading || undefined}
		aria-disabled={loading || undefined}
		className={classNames(
			className,
			styles.button,
			variant === "secondary" && styles.secondary,
			variant === "secondary-white" && styles.secondaryWhite,
			variant === "tertiary" && styles.tertiary,
			variant === "tertiary-transparent" && styles.tertiaryTransparent,
			disabled && styles.disabled,
		)}
		disabled={disabled}
		onClick={loading ? (event) => event.preventDefault() : onClick}
		type={type}
		{...props}
	>
		{loading && (
			<Icon
				className={classNames(styles.icon, styles.loading)}
				icon={
					variant === "secondary-white" || variant === "tertiary" || variant === "tertiary-transparent"
						? "functional.spinnerFilledBlack"
						: "functional.spinnerFilledWhite"
				}
			/>
		)}
		{renderIcon(iconLeft)}
		{children}
		{renderIcon(iconRight)}
	</button>
);

export default Button;

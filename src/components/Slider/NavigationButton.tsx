import classNames from "classnames";
import Icon from "@/components/Icon";
import styles from "./NavigationButton.module.scss";

type Props = Omit<React.ComponentProps<"button">, "disabled"> & {
	direction: "next" | "previous";
	disabled: boolean;
	label: string;
};

const NavigationButton = ({ className, direction, disabled, label, onClick, ...props }: Props) => (
	<button
		aria-disabled={disabled}
		aria-label={label}
		className={classNames(className, styles.button, disabled && styles.disabled)}
		onClick={disabled ? undefined : onClick}
		type="button"
		{...props}
	>
		<Icon
			className={styles.icon}
			icon={direction === "previous" ? "functional.arrowleftFilledWhite" : "functional.arrowrightFilledWhite"}
		/>
	</button>
);

export default NavigationButton;

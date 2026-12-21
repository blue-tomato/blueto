import classNames from "classnames";
import Icon, { type IconPath } from "./Icon";
import styles from "./NotificationBanner.module.scss";

type Type = "error" | "information" | "success";

type Props = React.ComponentProps<"div"> & {
	type?: Type;
};

const icons: Record<Type, IconPath> = {
	error: "functional.attentionOutlineBlack",
	information: "functional.infoOutlineBlack",
	success: "functional.checkDefaultBlack",
};

const NotificationBanner = ({ children, className, type = "information", ...props }: Props) => (
	<div
		className={classNames(
			className,
			styles.wrapper,
			type === "error" && styles.error,
			type === "information" && styles.information,
			type === "success" && styles.success,
		)}
		role={type === "error" ? "alert" : "status"}
		{...props}
	>
		<Icon className={styles.icon} icon={icons[type]} />
		<div>{children}</div>
	</div>
);

export default NotificationBanner;

import classNames from "classnames";
import styles from "./Caption.module.scss";

type Props = React.ComponentProps<"caption">;

const Caption = ({ children, className, ...props }: Props) => (
	<caption className={classNames(className, styles.wrapper)} {...props}>
		<div className={styles.text}>{children}</div>
	</caption>
);

export default Caption;

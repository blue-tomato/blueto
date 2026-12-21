import classNames from "classnames";
import styles from "./TextArea.module.scss";
import TextField from "./TextField";

type Props = React.ComponentProps<"textarea"> &
	Pick<React.ComponentProps<typeof TextField>, "error" | "helperText" | "label" | "optionalText" | "tooltip">;

const TextArea = ({
	"aria-describedby": describedBy,
	className,
	error,
	helperText,
	id,
	label,
	optionalText,
	tooltip,
	...props
}: Props) => (
	<TextField
		aria-describedby={describedBy}
		error={error}
		helperText={helperText}
		id={id}
		label={label}
		optionalText={optionalText}
		slots={{
			input: (attributes) => <textarea {...attributes} className={classNames(className, styles.textarea)} {...props} />,
		}}
		tooltip={tooltip}
	/>
);

export default TextArea;

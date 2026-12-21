import classNames from "classnames";
import { useId } from "react";
import styles from "./Checkbox.module.scss";
import Icon from "./Icon";

type Props = Omit<React.ComponentProps<"input">, "type"> & {
	error?: boolean | string;
};

const Checkbox = ({ children, className, error, id, ...props }: Props) => {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const errorTextId = `${inputId}-error-text`;
	const hasErrorText = typeof error === "string" && error !== "";

	return (
		<div className={styles.wrapper}>
			<label className={styles.label}>
				<span className={styles.box}>
					<input
						aria-describedby={hasErrorText ? errorTextId : undefined}
						aria-invalid={Boolean(error) || undefined}
						className={classNames(className, styles.input, error && styles.inputError)}
						id={inputId}
						type="checkbox"
						{...props}
					/>
					<Icon className={styles.mark} icon="functional.checkDefaultBlue" />
				</span>
				<span className={styles.text}>{children}</span>
			</label>
			{hasErrorText && (
				<div className={styles.errorText} id={errorTextId}>
					<Icon className={styles.errorIcon} icon="functional.attentionFilledRed" />
					{error}
				</div>
			)}
		</div>
	);
};

export default Checkbox;

import classNames from "classnames";
import { useId } from "react";
import Icon from "./Icon";
import styles from "./RadioButton.module.scss";

type Props = Omit<React.ComponentProps<"input">, "type"> & {
	error?: boolean | string;
};

const RadioButton = ({ children, className, error, id, ...props }: Props) => {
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
						type="radio"
						{...props}
					/>
					<span className={styles.mark} />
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

export default RadioButton;

import classNames from "classnames";
import { useId } from "react";
import Icon from "./Icon";
import styles from "./TextField.module.scss";
import Tooltip from "./Tooltip";

type InputAttributes = {
	"aria-describedby"?: string;
	"aria-invalid"?: boolean;
	id: string;
};

type Props = React.ComponentProps<"input"> & {
	error?: boolean | string;
	helperText?: string;
	label?: string;
	optionalText?: string;
	slots?: {
		afterInput?: React.ReactNode;
		input?: (attributes: InputAttributes) => React.ReactNode;
	};
	tooltip?: string;
};

const TextField = ({
	"aria-describedby": describedBy,
	className,
	error,
	helperText,
	id,
	label,
	optionalText,
	slots,
	tooltip,
	...props
}: Props) => {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const helperTextId = `${inputId}-helper-text`;
	const errorTextId = `${inputId}-error-text`;
	const tooltipId = `${inputId}-tooltip`;
	const hasErrorText = typeof error === "string" && error !== "";
	const inputAttributes: InputAttributes = {
		"aria-describedby":
			[describedBy, helperText && helperTextId, hasErrorText && errorTextId].filter(Boolean).join(" ") || undefined,
		"aria-invalid": Boolean(error) || undefined,
		id: inputId,
	};

	return (
		<div className={styles.wrapper}>
			{(label || optionalText) && (
				<label className={styles.label} htmlFor={inputId}>
					{label}
					{optionalText && <span className={styles.optionalText}> {optionalText}</span>}
				</label>
			)}

			<div className={classNames(styles.inputWrapper, error && styles.inputWrapperError)}>
				{slots?.input ? (
					slots.input(inputAttributes)
				) : (
					<input {...inputAttributes} className={classNames(className, styles.input)} {...props} />
				)}

				{slots?.afterInput}

				{tooltip && (
					<>
						<button aria-label={tooltip} className={styles.tooltipButton} data-tooltip-id={tooltipId} type="button">
							<Icon className={styles.icon} icon="functional.helpFilledWhite" />
						</button>
						<Tooltip id={tooltipId}>{tooltip}</Tooltip>
					</>
				)}
			</div>

			{helperText && (
				<div className={styles.helperText} id={helperTextId}>
					<Icon className={styles.icon} icon="functional.infoOutlineBlack" />
					{helperText}
				</div>
			)}
			{hasErrorText && (
				<div className={styles.errorText} id={errorTextId}>
					<Icon className={styles.icon} icon="functional.attentionFilledRed" />
					{error}
				</div>
			)}
		</div>
	);
};

export default TextField;

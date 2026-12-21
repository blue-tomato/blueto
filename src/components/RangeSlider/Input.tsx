import { clamp } from "es-toolkit";
import { useState } from "react";
import styles from "./Input.module.scss";

type Props = {
	label: string;
	max: number;
	min: number;
	onValueChange?: (value: number) => void;
	placeholder?: string;
	symbol?: string;
	value: number;
};

const Input = ({ label, max, min, onValueChange, placeholder, symbol, value }: Props) => {
	const [draft, setDraft] = useState<string>();

	const commit = () => {
		if (draft === undefined) return;

		const committedValue = clamp(Number(draft) || 0, min, max);

		setDraft(undefined);

		if (committedValue !== value) onValueChange?.(committedValue);
	};

	return (
		<label className={styles.wrapper}>
			<input
				aria-label={label}
				className={styles.input}
				inputMode="numeric"
				onBlur={commit}
				onChange={(event) => setDraft(event.target.value.replace(/\D+/g, ""))}
				onKeyDown={(event) => {
					if (event.key === "Enter") commit();
				}}
				placeholder={placeholder}
				value={draft ?? value}
			/>

			{symbol && <span className={styles.symbol}>{symbol}</span>}
		</label>
	);
};

export default Input;

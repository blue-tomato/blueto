import classNames from "classnames";
import styles from "./Slider.module.scss";

type Props = {
	className?: string;
	max: number;
	maxText: string;
	maxValue: number;
	min: number;
	minText: string;
	minValue: number;
	onMaxValueChange?: (value: number) => void;
	onMinValueChange?: (value: number) => void;
};

const Slider = ({
	className,
	max,
	maxText,
	maxValue,
	min,
	minText,
	minValue,
	onMaxValueChange,
	onMinValueChange,
}: Props) => {
	const toPercent = (value: number) => (max === min ? 0 : ((value - min) / (max - min)) * 100);

	return (
		<div className={classNames(className, styles.wrapper)}>
			<div className={styles.track}>
				<div
					className={styles.trackSelected}
					style={{ left: `${toPercent(minValue)}%`, right: `${100 - toPercent(maxValue)}%` }}
				/>
			</div>

			<input
				aria-label={minText}
				className={styles.range}
				max={max}
				min={min}
				onChange={(event) => {
					const value = Number(event.target.value);

					if (value < maxValue) onMinValueChange?.(value);
				}}
				type="range"
				value={minValue}
			/>
			<input
				aria-label={maxText}
				className={styles.range}
				max={max}
				min={min}
				onChange={(event) => {
					const value = Number(event.target.value);

					if (value > minValue) onMaxValueChange?.(value);
				}}
				type="range"
				value={maxValue}
			/>
		</div>
	);
};

export default Slider;

import classNames from "classnames";
import styles from "./index.module.scss";
import Input from "./Input";
import Slider from "./Slider";

type Props = React.ComponentProps<"div"> & {
	max?: number;
	maxText?: string;
	maxValue?: number;
	min?: number;
	minText?: string;
	minValue?: number;
	onMaxValueChange?: (value: number) => void;
	onMinValueChange?: (value: number) => void;
	placeholderMax?: string;
	placeholderMin?: string;
	rangeText?: React.ReactNode;
	resultText?: React.ReactNode;
	symbol?: string;
};

const RangeSlider = ({
	className,
	max = 100,
	maxText = "Maximum",
	maxValue = max,
	min = 0,
	minText = "Minimum",
	minValue = min,
	onMaxValueChange,
	onMinValueChange,
	placeholderMax,
	placeholderMin,
	rangeText = "-",
	resultText,
	symbol,
	...props
}: Props) => (
	<div className={classNames(className, styles.wrapper)} {...props}>
		<div className={styles.inputs}>
			<Input
				label={minText}
				max={maxValue - 1}
				min={min}
				onValueChange={onMinValueChange}
				placeholder={placeholderMin}
				symbol={symbol}
				value={minValue}
			/>
			<span>{rangeText}</span>
			<Input
				label={maxText}
				max={max}
				min={minValue + 1}
				onValueChange={onMaxValueChange}
				placeholder={placeholderMax}
				symbol={symbol}
				value={maxValue}
			/>
		</div>

		<Slider
			className={styles.slider}
			max={max}
			maxText={maxText}
			maxValue={maxValue}
			min={min}
			minText={minText}
			minValue={minValue}
			onMaxValueChange={onMaxValueChange}
			onMinValueChange={onMinValueChange}
		/>

		{resultText && <p className={styles.resultText}>{resultText}</p>}
	</div>
);

export default RangeSlider;

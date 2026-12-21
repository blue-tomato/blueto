import classNames from "classnames";
import { forwardRef, type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import Icon from "../Icon";
import styles from "./index.module.scss";

type IconProp = React.ComponentProps<typeof Icon>["icon"];

type Option = {
	icon?: IconProp;
	label: string;
	value: string;
};

type Props = Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> & {
	color?: "default" | "black" | "grey";
	defaultValue?: string;
	disabled?: boolean;
	icon?: IconProp;
	label: string;
	onChange?: (value: string) => void;
	options: Option[];
	placeholder?: string;
	size?: "large" | "small";
	value?: string;
};

const Dropdown = forwardRef<HTMLDivElement, Props>(
	(
		{
			className,
			color = "default",
			defaultValue,
			disabled = false,
			icon,
			label,
			onChange,
			options,
			placeholder = label,
			size = "large",
			value,
			...props
		},
		ref,
	) => {
		const id = useId();
		const listboxId = `${id}-listbox`;
		const optionId = (index: number) => `${id}-option-${index}`;
		const listboxRef = useRef<HTMLDivElement>(null);
		const [open, setOpen] = useState(false);
		const [activeIndex, setActiveIndex] = useState(0);
		const [internalValue, setInternalValue] = useState(defaultValue);

		const isControlled = value !== undefined;
		const selectedValue = isControlled ? value : internalValue;
		const selectedIndex = options.findIndex((option) => option.value === selectedValue);
		const selectedOption = selectedIndex === -1 ? undefined : options[selectedIndex];
		const lastIndex = options.length - 1;

		useEffect(() => {
			if (open) listboxRef.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" });
		}, [activeIndex, open]);

		const openAt = (index: number) => {
			setActiveIndex(index);
			setOpen(true);
		};

		const select = (index: number) => {
			const option = options[index];
			setOpen(false);
			if (!option) return;
			if (!isControlled) setInternalValue(option.value);
			onChange?.(option.value);
		};

		const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
			if (disabled) return;

			const initialIndex = Math.max(selectedIndex, 0);
			const targetIndexes: Partial<Record<string, number>> = open
				? {
						ArrowDown: Math.min(activeIndex + 1, lastIndex),
						ArrowUp: Math.max(activeIndex - 1, 0),
						End: lastIndex,
						Home: 0,
					}
				: {
						" ": initialIndex,
						ArrowDown: initialIndex,
						ArrowUp: initialIndex,
						End: lastIndex,
						Enter: initialIndex,
						Home: 0,
					};
			const targetIndex = targetIndexes[event.key];

			if (targetIndex !== undefined) openAt(targetIndex);
			else if (open && (event.key === "Enter" || event.key === " ")) select(activeIndex);
			else if (open && event.key === "Escape") setOpen(false);
			else return;

			event.preventDefault();
		};

		const leadingIcon = icon ?? selectedOption?.icon;

		return (
			<div
				ref={ref}
				className={classNames(
					className,
					styles.wrapper,
					styles[color],
					styles[size],
					open && styles.open,
					disabled && styles.disabled,
				)}
				{...props}
			>
				<div
					role="combobox"
					tabIndex={disabled ? -1 : 0}
					className={styles.trigger}
					aria-activedescendant={open ? optionId(activeIndex) : undefined}
					aria-controls={listboxId}
					aria-disabled={disabled}
					aria-expanded={open}
					aria-haspopup="listbox"
					aria-label={label}
					onBlur={() => setOpen(false)}
					onClick={() => {
						if (disabled) return;
						if (open) setOpen(false);
						else openAt(Math.max(selectedIndex, 0));
					}}
					onKeyDown={handleKeyDown}
				>
					{leadingIcon && <Icon className={styles.leadingIcon} icon={leadingIcon} alt="" />}
					<span className={styles.text}>{selectedOption?.label ?? placeholder}</span>
					<Icon
						className={styles.arrow}
						icon={open ? "functional.arrowupDefaultBlack" : "functional.arrowdownDefaultBlack"}
						alt=""
					/>
				</div>

				{open && (
					<div
						ref={listboxRef}
						id={listboxId}
						role="listbox"
						className={styles.list}
						aria-label={label}
						onMouseDown={(event) => event.preventDefault()}
					>
						{options.map((option, index) => (
							<div
								key={option.value}
								id={optionId(index)}
								role="option"
								tabIndex={-1}
								aria-selected={index === selectedIndex}
								className={classNames(styles.option, index === activeIndex && styles.optionActive)}
								onClick={() => select(index)}
								onMouseEnter={() => setActiveIndex(index)}
							>
								{option.icon && <Icon className={styles.leadingIcon} icon={option.icon} alt="" />}
								<span className={styles.text}>{option.label}</span>
							</div>
						))}
					</div>
				)}
			</div>
		);
	},
);

export default Dropdown;
export type { Option as DropdownOption, Props as DropdownProps };

import classNames from "classnames";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./Dropdown.module.scss";
import Icon, { type IconPath } from "./Icon";

type Option = {
	icon?: IconPath;
	label: string;
	value: string;
};

type Props = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
	defaultValue?: string;
	disabled?: boolean;
	icon?: IconPath;
	label: string;
	name?: string;
	onChange?: (value: string) => void;
	options: Option[];
	placeholder?: string;
	size?: "large" | "small";
	value?: string;
};

const typeaheadTimeout = 500;

const isRepeatedCharacter = (text: string) => [...text].every((character) => character === text[0]);

const Dropdown = ({
	className,
	defaultValue,
	disabled = false,
	icon,
	label,
	name,
	onChange,
	options,
	placeholder = label,
	size = "large",
	value,
	...props
}: Props) => {
	const id = useId();
	const listboxId = `${id}-listbox`;
	const optionId = (index: number) => `${id}-option-${index}`;
	const listboxRef = useRef<HTMLDivElement>(null);
	const typeahead = useRef({ text: "", timeout: 0 });
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);
	const [internalValue, setInternalValue] = useState(defaultValue);

	const isControlled = value !== undefined;
	const selectedValue = isControlled ? value : internalValue;
	const selectedIndex = options.findIndex((option) => option.value === selectedValue);
	const selectedOption = options[selectedIndex];
	const lastIndex = options.length - 1;

	useEffect(() => {
		if (isOpen) listboxRef.current?.children[activeIndex]?.scrollIntoView({ block: "nearest" });
	}, [activeIndex, isOpen]);

	useEffect(() => () => window.clearTimeout(typeahead.current.timeout), []);

	const openAt = (index: number) => {
		setActiveIndex(index);
		setIsOpen(true);
	};

	const select = (index: number) => {
		const option = options[index];

		setIsOpen(false);

		if (!option) return;
		if (!isControlled) setInternalValue(option.value);

		onChange?.(option.value);
	};

	const findTypedOption = (character: string) => {
		const isContinuing = typeahead.current.text !== "";
		const text = (typeahead.current.text + character).toLowerCase();
		const currentIndex = isOpen ? activeIndex : selectedIndex;
		const findStartingWith = (prefix: string, startIndex: number) =>
			[...options.slice(startIndex), ...options.slice(0, startIndex)].find((option) =>
				option.label.toLowerCase().startsWith(prefix),
			);
		const match =
			findStartingWith(text, isContinuing ? Math.max(currentIndex, 0) : currentIndex + 1) ??
			(isRepeatedCharacter(text) ? findStartingWith(text[0], currentIndex + 1) : undefined);

		window.clearTimeout(typeahead.current.timeout);
		typeahead.current = {
			text,
			timeout: window.setTimeout(() => {
				typeahead.current.text = "";
			}, typeaheadTimeout),
		};

		return match ? options.indexOf(match) : -1;
	};

	const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (disabled || options.length === 0) return;

		const isTyping =
			event.key.length === 1 &&
			!event.altKey &&
			!event.ctrlKey &&
			!event.metaKey &&
			(event.key !== " " || typeahead.current.text !== "");

		if (isTyping) {
			const typedIndex = findTypedOption(event.key);

			if (typedIndex !== -1) openAt(typedIndex);

			event.preventDefault();

			return;
		}

		if (isOpen && (event.key === "Tab" || (event.altKey && event.key === "ArrowUp"))) {
			select(activeIndex);

			if (event.key !== "Tab") event.preventDefault();

			return;
		}

		const initialIndex = Math.max(selectedIndex, 0);
		const targetIndexes: Partial<Record<string, number>> = isOpen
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
		else if (isOpen && (event.key === "Enter" || event.key === " ")) select(activeIndex);
		else if (isOpen && event.key === "Escape") setIsOpen(false);
		else return;

		event.preventDefault();
	};

	const leadingIcon = icon ?? selectedOption?.icon;

	return (
		<div
			className={classNames(
				className,
				styles.wrapper,
				size === "large" && styles.large,
				size === "small" && styles.small,
				isOpen && styles.open,
				disabled && styles.disabled,
			)}
		>
			<div
				{...props}
				aria-activedescendant={isOpen ? optionId(activeIndex) : undefined}
				aria-controls={isOpen ? listboxId : undefined}
				aria-disabled={disabled}
				aria-expanded={isOpen}
				aria-haspopup="listbox"
				aria-label={label}
				className={styles.trigger}
				onBlur={() => setIsOpen(false)}
				onClick={() => {
					if (disabled || options.length === 0) return;
					if (isOpen) setIsOpen(false);
					else openAt(Math.max(selectedIndex, 0));
				}}
				onKeyDown={handleKeyDown}
				role="combobox"
				tabIndex={disabled ? -1 : 0}
			>
				{leadingIcon && <Icon className={styles.leadingIcon} icon={leadingIcon} />}
				<span className={styles.text}>{selectedOption?.label ?? placeholder}</span>
				<Icon
					className={styles.arrow}
					icon={isOpen ? "functional.arrowupDefaultBlack" : "functional.arrowdownDefaultBlack"}
				/>
			</div>

			{isOpen && (
				<div
					ref={listboxRef}
					aria-label={label}
					className={styles.list}
					id={listboxId}
					onMouseDown={(event) => event.preventDefault()}
					role="listbox"
					tabIndex={-1}
				>
					{options.map((option, index) => (
						<div
							key={option.value}
							aria-selected={index === selectedIndex}
							className={classNames(styles.option, index === activeIndex && styles.optionActive)}
							id={optionId(index)}
							onClick={() => select(index)}
							onMouseEnter={() => setActiveIndex(index)}
							role="option"
							tabIndex={-1}
						>
							{option.icon && <Icon className={styles.leadingIcon} icon={option.icon} />}
							<span className={styles.text}>{option.label}</span>
						</div>
					))}
				</div>
			)}

			{name && <input name={name} type="hidden" value={selectedValue ?? ""} />}
		</div>
	);
};

export default Dropdown;

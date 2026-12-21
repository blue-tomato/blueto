import classNames from "classnames";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./OptionRow.module.scss";

type Props = {
	children: React.ReactElement[];
	className?: string;
	moreText: (count: number) => string;
};

const OptionRow = ({ children, className, moreText }: Props) => {
	const measureRef = useRef<HTMLDivElement>(null);
	const rowRef = useRef<HTMLDivElement>(null);
	const [isExpanded, setIsExpanded] = useState(false);
	const [visibleCount, setVisibleCount] = useState(children.length);

	useLayoutEffect(() => {
		const measure = measureRef.current;

		if (!measure) return undefined;

		const update = () => {
			const items = [...measure.children] as HTMLElement[];
			const moreLabel = items.pop();
			const firstRow = items.filter((item) => item.offsetTop === items[0]?.offsetTop);

			if (!moreLabel || firstRow.length === items.length) {
				setVisibleCount(items.length);

				return;
			}

			const availableWidth =
				measure.clientWidth - moreLabel.offsetWidth - Number.parseFloat(getComputedStyle(measure).columnGap);

			setVisibleCount(firstRow.filter((item) => item.offsetLeft + item.offsetWidth <= availableWidth).length);
		};

		update();

		const resizeObserver = new ResizeObserver(update);

		resizeObserver.observe(measure);

		return () => resizeObserver.disconnect();
	}, [children.length]);

	const hiddenCount = children.length - visibleCount;

	const expand = () => {
		setIsExpanded(true);
		requestAnimationFrame(() => (rowRef.current?.children[visibleCount] as HTMLElement | undefined)?.focus());
	};

	return (
		<div className={classNames(className, styles.wrapper)}>
			<div ref={rowRef} className={classNames(styles.row, isExpanded && styles.expanded)}>
				{isExpanded ? children : children.slice(0, visibleCount)}
				{!isExpanded && hiddenCount > 0 && (
					<button className={styles.more} onClick={expand} type="button">
						{moreText(hiddenCount)}
					</button>
				)}
			</div>

			<div ref={measureRef} aria-hidden className={classNames(styles.row, styles.measure)}>
				{children}
				<span className={styles.more}>{moreText(children.length)}</span>
			</div>
		</div>
	);
};

export default OptionRow;

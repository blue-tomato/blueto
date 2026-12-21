import classNames from "classnames";
import { useEffect, useRef, useState } from "react";
import Caption from "./Caption";
import styles from "./index.module.scss";

type Props = React.ComponentProps<"div"> & {
	caption?: string;
	firstColumnSticky?: boolean;
	header?: boolean;
	rows?: string[][];
	scrollText?: string;
};

const Table = ({
	caption,
	className,
	firstColumnSticky = false,
	header = true,
	rows = [],
	scrollText = "Scroll horizontally to see more",
	...props
}: Props) => {
	const [isScrollable, setIsScrollable] = useState(false);
	const [hoveredCell, setHoveredCell] = useState<[number, number]>();
	const scrollContainerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const scrollContainer = scrollContainerRef.current;

		if (!scrollContainer) return;

		const resizeObserver = new ResizeObserver(() =>
			setIsScrollable(scrollContainer.scrollWidth > scrollContainer.clientWidth),
		);

		resizeObserver.observe(scrollContainer);
		for (const child of scrollContainer.children) resizeObserver.observe(child);

		return () => resizeObserver.disconnect();
	}, []);

	return (
		<div className={className} {...props}>
			<div
				ref={scrollContainerRef}
				aria-label={isScrollable ? caption : undefined}
				className={styles.scrollContainer}
				role={isScrollable && caption ? "region" : undefined}
				tabIndex={isScrollable ? 0 : undefined}
			>
				<table className={styles.table}>
					{caption && <Caption>{caption}</Caption>}

					<tbody>
						{rows.map((row, rowIndex) => (
							// oxlint-disable-next-line react/no-array-index-key -- rows have no identity and can be identical
							<tr key={rowIndex}>
								{row.map((cell, cellIndex) => {
									const isHeaderCell = header && rowIndex === 0;
									const isStickyCell = firstColumnSticky && cellIndex === 0;
									const CellElement = isHeaderCell || isStickyCell ? "th" : "td";

									return (
										<CellElement
											// oxlint-disable-next-line react/no-array-index-key -- cells have no identity and can be identical
											key={cellIndex}
											className={classNames(
												styles.cell,
												!isStickyCell && styles.cellHover,
												isHeaderCell && styles.cellHeader,
												isStickyCell && styles.cellSticky,
												hoveredCell &&
													(hoveredCell[0] === rowIndex || (!isStickyCell && hoveredCell[1] === cellIndex)) &&
													styles.cellHighlight,
												rowIndex === rows.length - 1 && styles.cellLastRow,
											)}
											onMouseEnter={() => setHoveredCell([rowIndex, cellIndex])}
											onMouseLeave={() => setHoveredCell(undefined)}
											scope={isHeaderCell ? "col" : isStickyCell ? "row" : undefined}
										>
											{cell}
										</CellElement>
									);
								})}
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{isScrollable && <div className={styles.scrollText}>{scrollText}</div>}
		</div>
	);
};

export default Table;

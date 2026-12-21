import classNames from "classnames";
import styles from "./index.module.scss";

const breakpoints = [
	{ className: styles.xs, label: "xs (< 768px)", name: "xs" },
	{ className: styles.s, label: "s (>= 768px)", name: "s" },
	{ className: styles.m, label: "m (>= 1024px)", name: "m" },
	{ className: styles.l, label: "l (>= 1200px)", name: "l" },
	{ className: styles.xl, label: "xl (>= 1400px)", name: "xl" },
];

const BreakpointsStory = () => (
	<div className={styles.wrapper}>
		<div className={styles.header}>Breakpoints (click to copy)</div>

		{breakpoints.map((breakpoint) => (
			<button
				key={breakpoint.name}
				className={classNames(styles.breakpoint, breakpoint.className)}
				onClick={() => {
					navigator.clipboard.writeText(`@include mediaQuery(${breakpoint.name}) {}`);
					alert(`Copied ${breakpoint.name} to clipboard!`);
				}}
				type="button"
			>
				<div className={styles.label}>{breakpoint.label}</div>
			</button>
		))}
	</div>
);

export default BreakpointsStory;

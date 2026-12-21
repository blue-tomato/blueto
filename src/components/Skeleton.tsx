import classNames from "classnames";
import { useEffect, useState } from "react";
import styles from "./Skeleton.module.scss";

type Props = React.ComponentProps<"div"> & {
	animation?: "none" | "pulse" | "wave";
	height?: number | string;
	lines?: number;
	loaded?: boolean;
	variant?: "circular" | "rectangular" | "text";
	width?: number | string;
};

const fadeDuration = 300;

const toLength = (value: number | string | undefined) => (typeof value === "number" ? `${value}px` : value);

const Skeleton = ({
	animation = "pulse",
	children,
	className,
	height,
	lines = 1,
	loaded = false,
	style,
	variant = "text",
	width,
	...props
}: Props) => {
	const [isContentShown, setIsContentShown] = useState(loaded);

	useEffect(() => {
		if (!loaded) {
			setIsContentShown(false);

			return undefined;
		}

		const timeout = window.setTimeout(() => setIsContentShown(true), fadeDuration);

		return () => window.clearTimeout(timeout);
	}, [loaded]);

	if (isContentShown)
		return (
			<div className={classNames(className, styles.content)} style={style} {...props}>
				{children}
			</div>
		);

	const shapeClassName = classNames(
		styles.skeleton,
		variant === "circular" && styles.circular,
		variant === "rectangular" && styles.rectangular,
		variant === "text" && styles.text,
		animation === "pulse" && styles.pulse,
		animation === "wave" && styles.wave,
		loaded && styles.fadeOut,
	);
	const shapeStyle = { height: toLength(height), width: toLength(width), ...style };

	if (variant === "text" && lines > 1)
		return (
			<div
				aria-hidden
				className={classNames(className, styles.lines)}
				style={{ width: toLength(width), ...style }}
				{...props}
			>
				{Array.from({ length: lines }, (_, index) => (
					<div
						// oxlint-disable-next-line react/no-array-index-key -- the lines are identical placeholders
						key={index}
						className={classNames(shapeClassName, index === lines - 1 && styles.lastLine)}
						style={{ height: toLength(height) }}
					/>
				))}
			</div>
		);

	return <div aria-hidden className={classNames(className, shapeClassName)} style={shapeStyle} {...props} />;
};

export default Skeleton;

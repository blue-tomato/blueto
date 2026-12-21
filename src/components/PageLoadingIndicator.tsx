import classNames from "classnames";
import { useEffect, useState } from "react";
import styles from "./PageLoadingIndicator.module.scss";

type Props = React.ComponentProps<"div"> & {
	loading?: boolean;
};

const showDelay = 500;

const PageLoadingIndicator = ({ className, loading = false, ...props }: Props) => {
	const [phase, setPhase] = useState<"done" | "hidden" | "loading">("hidden");

	useEffect(() => {
		if (!loading) {
			setPhase((currentPhase) => (currentPhase === "loading" ? "done" : currentPhase));

			return undefined;
		}

		const timeout = window.setTimeout(() => setPhase("loading"), showDelay);

		return () => window.clearTimeout(timeout);
	}, [loading]);

	return (
		<div
			aria-hidden
			className={classNames(
				className,
				styles.wrapper,
				phase === "loading" && styles.loading,
				phase === "done" && styles.done,
			)}
			{...props}
		>
			<div
				className={styles.bar}
				onAnimationEnd={() => setPhase((currentPhase) => (currentPhase === "done" ? "hidden" : currentPhase))}
			/>
		</div>
	);
};

export default PageLoadingIndicator;

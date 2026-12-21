import classNames from "classnames";
import Button from "./Button";
import styles from "./Pagination.module.scss";

type Props = React.ComponentProps<"div"> & {
	disableNextButton?: boolean;
	disablePreviousButton?: boolean;
	infoText?: React.ReactNode;
	mainText?: React.ReactNode;
	navigationText?: string;
	nextButtonText?: string;
	onNextButtonClick?: () => void;
	onPreviousButtonClick?: () => void;
	previousButtonText?: string;
	progressBar?: number;
};

const Pagination = ({
	className,
	disableNextButton = false,
	disablePreviousButton = false,
	infoText,
	mainText,
	navigationText = "Pagination",
	nextButtonText = "Next page",
	onNextButtonClick,
	onPreviousButtonClick,
	previousButtonText = "Previous page",
	progressBar,
	...props
}: Props) => (
	<div className={classNames(className, styles.wrapper)} {...props}>
		{infoText && <div className={styles.infoText}>{infoText}</div>}
		{progressBar !== undefined && (
			<div className={styles.progressBar}>
				<div className={styles.progress} style={{ width: `${progressBar * 100}%` }} />
			</div>
		)}
		<nav aria-label={navigationText} className={styles.buttons}>
			<Button
				aria-label={previousButtonText}
				className={styles.button}
				disabled={disablePreviousButton}
				iconLeft="functional.arrowleftDefaultWhite"
				onClick={onPreviousButtonClick}
				variant="secondary"
			/>
			{mainText && (
				<span aria-current="page" className={styles.mainText}>
					{mainText}
				</span>
			)}
			<Button
				aria-label={nextButtonText}
				className={styles.button}
				disabled={disableNextButton}
				iconLeft="functional.arrowrightDefaultWhite"
				onClick={onNextButtonClick}
				variant="secondary"
			/>
		</nav>
	</div>
);

export default Pagination;

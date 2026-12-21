import { useState } from "react";
import Icon from "./Icon";
import styles from "./PasswordField.module.scss";
import TextField from "./TextField";

type Props = Omit<React.ComponentProps<typeof TextField>, "slots" | "type"> & {
	revealText?: string;
};

const PasswordField = ({ revealText = "Show password", ...props }: Props) => {
	const [isRevealed, setIsRevealed] = useState(false);

	return (
		<TextField
			slots={{
				afterInput: (
					<button
						aria-label={revealText}
						aria-pressed={isRevealed}
						className={styles.revealButton}
						onClick={() => setIsRevealed(!isRevealed)}
						onMouseDown={(event) => event.preventDefault()}
						type="button"
					>
						<Icon
							className={styles.iconBlurred}
							icon={isRevealed ? "functional.eyeclosedDefaultGrey" : "functional.eyeopenDefaultGrey"}
						/>
						<Icon
							className={styles.iconFocused}
							icon={isRevealed ? "functional.eyeclosedDefaultBlack" : "functional.eyeopenDefaultBlack"}
						/>
					</button>
				),
			}}
			type={isRevealed ? "text" : "password"}
			{...props}
		/>
	);
};

export default PasswordField;

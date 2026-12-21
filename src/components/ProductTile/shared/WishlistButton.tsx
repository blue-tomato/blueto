import Button from "@/components/Button";
import Icon from "@/components/Icon";
import styles from "./WishlistButton.module.scss";

type Props = {
	active: boolean;
	addText: string;
	onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
	removeText: string;
};

const WishlistButton = ({ active, addText, onClick, removeText }: Props) => (
	<Button
		aria-label={active ? removeText : addText}
		className={styles.button}
		onClick={onClick}
		variant="secondary-white"
	>
		<Icon icon={active ? "functional.heartFilledBlue" : "functional.heartFilledGrey"} />
	</Button>
);

export default WishlistButton;

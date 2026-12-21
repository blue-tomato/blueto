import classNames from "classnames";
import styles from "./Price.module.scss";

type Props = {
	className?: string;
	originalPriceText?: string;
	price: string;
	salePrice?: string;
	salePriceText?: string;
};

const Price = ({ className, originalPriceText, price, salePrice, salePriceText }: Props) => (
	<div className={classNames(className, styles.price)}>
		{salePrice ? (
			<>
				<span className={styles.originalPrice}>
					<span className={styles.visuallyHidden}>{originalPriceText} </span>
					{price}
				</span>
				<span className={styles.salePrice}>
					<span className={styles.visuallyHidden}>{salePriceText} </span>
					{salePrice}
				</span>
			</>
		) : (
			price
		)}
	</div>
);

export default Price;

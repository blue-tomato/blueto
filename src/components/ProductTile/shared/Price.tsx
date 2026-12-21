import classNames from "classnames";
import styles from "./Price.module.scss";

type Props = {
	className?: string;
	price: string;
	salePrice?: string;
};

const Price = ({ className, price, salePrice }: Props) => (
	<div className={classNames(className, styles.price)}>
		{salePrice ? (
			<>
				<span className={styles.originalPrice}>{price}</span>
				<span className={styles.salePrice}>{salePrice}</span>
			</>
		) : (
			price
		)}
	</div>
);

export default Price;

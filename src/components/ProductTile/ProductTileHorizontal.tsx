import classNames from "classnames";
import Icon from "@/components/Icon";
import styles from "./ProductTileHorizontal.module.scss";
import Price from "./shared/Price";

type Props = React.ComponentProps<"div"> & {
	brandName: string;
	color: string;
	colorText?: string;
	imageAlt: string;
	imageUrl: string;
	onQuantityChange?: (quantity: number) => void;
	onRemove?: () => void;
	price: string;
	productName: string;
	quantity: number;
	quantityText?: string;
	removeText?: string;
	size: string;
	sizeText?: string;
};

const ProductTileHorizontal = ({
	brandName,
	className,
	color,
	colorText = "Color",
	imageAlt,
	imageUrl,
	onQuantityChange,
	onRemove,
	price,
	productName,
	quantity,
	quantityText = "Quantity",
	removeText = "Remove product",
	size,
	sizeText = "Size",
	...props
}: Props) => (
	<div className={classNames(className, styles.tile)} {...props}>
		<img alt={imageAlt} className={styles.image} src={imageUrl} />

		<div className={styles.info}>
			<div className={styles.details}>
				<p className={styles.brandName}>{brandName}</p>
				<p className={styles.productName}>{productName}</p>

				<div className={styles.attributes}>
					<span className={styles.attribute}>
						{colorText}: {color}
					</span>
					<span className={styles.attribute}>
						{sizeText}: {size}
					</span>
				</div>
			</div>

			<div className={styles.actions}>
				<span className={styles.quantity}>
					<select
						aria-label={quantityText}
						className={styles.quantitySelect}
						onChange={(event) => onQuantityChange?.(Number(event.target.value))}
						value={quantity}
					>
						{Array.from({ length: Math.max(10, quantity) }, (_, index) => index + 1).map((option) => (
							<option key={option} value={option}>
								{option}
							</option>
						))}
					</select>
					<Icon className={styles.quantityIcon} icon="functional.arrowdownDefaultBlack" />
				</span>

				<Price className={styles.price} price={price} />
			</div>

			{onRemove && (
				<button aria-label={removeText} className={styles.removeButton} onClick={onRemove} type="button">
					<Icon className={styles.removeIcon} icon="functional.closeDefaultGrey" />
				</button>
			)}
		</div>
	</div>
);

export default ProductTileHorizontal;

import classNames from "classnames";
import styles from "./ProductTileVertical.module.scss";
import Color from "./shared/Color";
import OptionRow from "./shared/OptionRow";
import Price from "./shared/Price";
import WishlistButton from "./shared/WishlistButton";

type ColorOption = {
	active?: boolean;
	color: string;
	label: string;
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

type Flag = {
	label: string;
	type: "default" | "sale" | "special";
};

type SizeOption = {
	label: string;
	onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

type Props = React.ComponentProps<"div"> & {
	brandName: string;
	colors?: ColorOption[];
	flags?: Flag[];
	href: string;
	imageAlt: string;
	imageUrl: string;
	moreText?: (count: number) => string;
	onWishlistClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
	originalPriceText?: string;
	price: string;
	productName: string;
	salePrice?: string;
	salePriceText?: string;
	sizes?: SizeOption[];
	wishlistActive?: boolean;
	wishlistAddText?: string;
	wishlistRemoveText?: string;
};

const ProductTileVertical = ({
	brandName,
	className,
	colors = [],
	flags = [],
	href,
	imageAlt,
	imageUrl,
	moreText = (count) => `+${count} more`,
	onWishlistClick,
	originalPriceText = "Original price",
	price,
	productName,
	salePrice,
	salePriceText = "Sale price",
	sizes = [],
	wishlistActive = false,
	wishlistAddText = "Add to wishlist",
	wishlistRemoveText = "Remove from wishlist",
	...props
}: Props) => (
	<div className={classNames(className, styles.tile)} {...props}>
		<div className={styles.imageContainer}>
			<img alt={imageAlt} className={styles.image} src={imageUrl} />

			{flags.length > 0 && (
				<div className={styles.flags}>
					{flags.map((flag) => (
						<div
							key={flag.label}
							className={classNames(
								styles.flag,
								flag.type === "sale" && styles.sale,
								flag.type === "special" && styles.special,
							)}
						>
							{flag.label}
						</div>
					))}
				</div>
			)}

			{onWishlistClick && (
				<WishlistButton
					active={wishlistActive}
					addText={wishlistAddText}
					onClick={onWishlistClick}
					removeText={wishlistRemoveText}
				/>
			)}
		</div>

		<div className={styles.info}>
			<h3 className={styles.title}>
				<a className={styles.link} href={href}>
					<span className={styles.brandName}>{brandName}</span>{" "}
					<span className={styles.productName}>{productName}</span>
				</a>
			</h3>

			<Price originalPriceText={originalPriceText} price={price} salePrice={salePrice} salePriceText={salePriceText} />

			{colors.length > 0 && (
				<OptionRow className={styles.options} moreText={moreText}>
					{colors.map((color) => (
						<Color
							key={color.label}
							active={color.active}
							color={color.color}
							label={color.label}
							onClick={color.onClick}
						/>
					))}
				</OptionRow>
			)}

			{sizes.length > 0 && (
				<OptionRow className={styles.options} moreText={moreText}>
					{sizes.map((size) => (
						<button key={size.label} className={styles.size} onClick={size.onClick} type="button">
							{size.label}
						</button>
					))}
				</OptionRow>
			)}
		</div>
	</div>
);

export default ProductTileVertical;

import { useState } from "react";
import ProductTileHorizontal from "@/components/ProductTile/ProductTileHorizontal";
import type { StoryMeta } from "@/types";
import styles from "./ProductTileHorizontal.stories.module.scss";

const Docs: StoryMeta<typeof ProductTileHorizontal> = {
	title: "BLUETO/components/ProductTile/Horizontal",
	component: ProductTileHorizontal,
	render: (props) => {
		const [quantity, setQuantity] = useState(props.quantity);

		return (
			<div className={styles.wrapper}>
				<ProductTileHorizontal
					{...props}
					onQuantityChange={setQuantity}
					onRemove={() => alert("Product removed!")}
					quantity={quantity}
				/>
			</div>
		);
	},
	args: {
		brandName: "Nike",
		color: "Watermelon/BLK/Watermelon",
		imageAlt: "A person wearing a colorful sweatshirt",
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305011128_front.jpg-fqby-dYy42g8wuknk5UgMAnj_4E/Franchise+Handschuhe.jpg?$tsl$&wid=105&hei=140&fit=crop%2C1",
		price: "€ 89,95",
		productName: "Zoom Janoski Canvas Premium Skateschuhe",
		quantity: 1,
		size: "EU Size - 39.0",
	},
	parameters: {
		links: {
			confluence: "5IFJZQ",
			figma: "rUIq4O2W7nCzofq3nFoURP/BLUETO-Components?node-id=1973-126",
		},
	},
};

const Default: StoryMeta<typeof ProductTileHorizontal> = {};

const Large: StoryMeta<typeof ProductTileHorizontal> = {
	render: (props) => {
		const [quantity, setQuantity] = useState(props.quantity);

		return (
			<div className={styles.large}>
				<ProductTileHorizontal
					{...props}
					onQuantityChange={setQuantity}
					onRemove={() => alert("Product removed!")}
					quantity={quantity}
				/>
			</div>
		);
	},
	args: {
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305011128_front.jpg-fqby-dYy42g8wuknk5UgMAnj_4E/Franchise+Handschuhe.jpg?$tsl$&wid=138&hei=184&fit=crop%2C1",
		price: "€ 59,95",
	},
};

const WithHighQuantity: StoryMeta<typeof ProductTileHorizontal> = {
	args: {
		quantity: 15,
	},
};

export default Docs;
export { Default, Large, WithHighQuantity };

import { useState } from "react";
import ProductTileVertical from "@/components/ProductTile/ProductTileVertical";
import type { StoryMeta } from "@/types";
import styles from "./ProductTileVertical.stories.module.scss";

const colorOptions = [
	{
		color: "#b9e2c7",
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305499878_front.jpg-D72T_m4XYvxrHJ86-ueTb6DnUss/305499878+front+jpg.jpg?$tsl$&wid=662&hei=882&fit=crop%2C1",
		label: "Light green",
	},
	{
		color: "#d82c2c",
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305499893_front.jpg-_qLzp3poLa1PJumH0qlPu758kpM/305499893+front+jpg.jpg?$tsl$&wid=662&hei=882&fit=crop%2C1",
		label: "Red",
	},
	{
		color: "#333333",
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305499888_front.jpg-GbAxvgmiMiE3lxT-EuzKswZjQpg/305499888+front+jpg.jpg?$tsl$&wid=662&hei=882&fit=crop%2C1",
		label: "Black",
	},
	{
		color: "#ffffff",
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305499883_front.jpg-1AnoaRYeyR_DN2YL2w8iDGPNCA4/305499883+front+jpg.jpg?$tsl$&wid=662&hei=882&fit=crop%2C1",
		label: "White",
	},
];

const sizeLabels = ["145", "148", "149", "152", "153W", "154", "155W", "156", "158W", "159"];

const Docs: StoryMeta<typeof ProductTileVertical> = {
	title: "BLUETO/components/ProductTile/Vertical",
	component: ProductTileVertical,
	render: (props) => (
		<div className={styles.wrapper}>
			<ProductTileVertical {...props} />
		</div>
	),
	args: {
		brandName: "Patagonia",
		href: "#",
		imageAlt: "A man wearing a light green Patagonia t-shirt",
		imageUrl:
			"https://images.blue-tomato.com/is/image/bluetomato/305499878_front.jpg-D72T_m4XYvxrHJ86-ueTb6DnUss/305499878+front+jpg.jpg?$tsl$&wid=662&hei=882&fit=crop%2C1",
		price: "€ 80,95",
		productName: "P-6 Logo Responsibili T-Shirt",
	},
	parameters: {
		links: {
			confluence: "5IFJZQ",
			figma: "rUIq4O2W7nCzofq3nFoURP/BLUETO-Components?node-id=1973-126",
		},
	},
};

const Default: StoryMeta<typeof ProductTileVertical> = {};

const MultipleProductsGrid: StoryMeta<typeof ProductTileVertical> = {
	render: (props) => {
		const [wishlist, setWishlist] = useState(["Chase T-Shirt"]);
		const [activeColor, setActiveColor] = useState(colorOptions[0]);
		const tiles = [
			{
				flags: [
					{ label: "New", type: "default" as const },
					{ label: "-10%", type: "sale" as const },
				],
				productName: "Chase T-Shirt",
				salePrice: "€ 72,85",
			},
			{
				colors: colorOptions.map((option) => ({
					...option,
					active: option === activeColor,
					onClick: () => setActiveColor(option),
				})),
				imageUrl: activeColor.imageUrl,
				productName: "Responsibili-Tee",
			},
			{ productName: "Classic Dot Tee", sizes: sizeLabels.map((label) => ({ label })) },
			{ flags: [{ label: "Special Edition", type: "special" as const }], productName: "Off The Wall Tee" },
		];

		return (
			<div className={styles.gridContainer}>
				{tiles.map((tile) => (
					<ProductTileVertical
						key={tile.productName}
						{...props}
						{...tile}
						onWishlistClick={() =>
							setWishlist(
								wishlist.includes(tile.productName)
									? wishlist.filter((productName) => productName !== tile.productName)
									: [...wishlist, tile.productName],
							)
						}
						wishlistActive={wishlist.includes(tile.productName)}
					/>
				))}
			</div>
		);
	},
};

const Wishlist: StoryMeta<typeof ProductTileVertical> = {
	render: (props) => {
		const [isActive, setIsActive] = useState(false);

		return (
			<div className={styles.wrapper}>
				<ProductTileVertical {...props} onWishlistClick={() => setIsActive(!isActive)} wishlistActive={isActive} />
			</div>
		);
	},
};

const WithColors: StoryMeta<typeof ProductTileVertical> = {
	render: (props) => {
		const [activeColor, setActiveColor] = useState(colorOptions[0]);

		return (
			<div className={styles.wrapper}>
				<ProductTileVertical
					{...props}
					colors={colorOptions.map((option) => ({
						...option,
						active: option === activeColor,
						onClick: () => setActiveColor(option),
					}))}
					imageUrl={activeColor.imageUrl}
				/>
			</div>
		);
	},
	args: {
		flags: [{ label: "-12%", type: "sale" }],
		salePrice: "€ 70,95",
	},
};

const WithFlags: StoryMeta<typeof ProductTileVertical> = {
	args: {
		flags: [
			{ label: "Neu", type: "default" },
			{ label: "-20%", type: "sale" },
			{ label: "Special Edition", type: "special" },
		],
	},
};

const WithSale: StoryMeta<typeof ProductTileVertical> = {
	args: {
		flags: [{ label: "-12%", type: "sale" }],
		salePrice: "€ 70,95",
	},
};

const WithSizes: StoryMeta<typeof ProductTileVertical> = {
	args: {
		brandName: "Santa Cruz",
		imageAlt: "A Santa Cruz snowboard with custom graphics",
		price: "€ 569,95",
		productName: "Jordan Small Pro 2023 Snowboard",
		sizes: sizeLabels.map((label) => ({ label })),
	},
};

export default Docs;
export { Default, MultipleProductsGrid, Wishlist, WithColors, WithFlags, WithSale, WithSizes };

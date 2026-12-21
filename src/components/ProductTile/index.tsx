import ProductTileHorizontal from "./ProductTileHorizontal";
import ProductTileVertical from "./ProductTileVertical";

type Props =
	| ({ variant: "horizontal" } & React.ComponentProps<typeof ProductTileHorizontal>)
	| ({ variant?: "vertical" } & React.ComponentProps<typeof ProductTileVertical>);

const ProductTile = (props: Props) => {
	if (props.variant === "horizontal") {
		const { variant, ...horizontalProps } = props;

		return <ProductTileHorizontal {...horizontalProps} />;
	}

	const { variant, ...verticalProps } = props;

	return <ProductTileVertical {...verticalProps} />;
};

export default ProductTile;

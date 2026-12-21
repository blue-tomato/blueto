import { flip, offset, shift } from "@floating-ui/dom";
import classNames from "classnames";
import { type ITooltip, Tooltip as ReactTooltip, type TooltipRefProps } from "react-tooltip";
import styles from "./Tooltip.module.scss";

type Props = Pick<ITooltip, "anchorSelect" | "children" | "id"> & {
	ref?: React.Ref<TooltipRefProps>;
	variant?: "black" | "yellow";
};

const middlewares = [offset(14), flip({ fallbackAxisSideDirection: "start" }), shift({ padding: 16 })];

const Tooltip = ({ anchorSelect, children, id, ref, variant = "yellow" }: Props) => (
	<div className={styles.wrapper}>
		<ReactTooltip
			ref={ref}
			anchorSelect={anchorSelect}
			arrowSize={15}
			className={classNames(styles.tooltip, variant === "black" ? styles.black : styles.yellow)}
			delayHide={0}
			delayShow={0}
			globalCloseEvents={{ escape: true }}
			id={id}
			middlewares={middlewares}
			place="top"
		>
			{children}
		</ReactTooltip>
	</div>
);

export default Tooltip;

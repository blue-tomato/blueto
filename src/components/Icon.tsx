import classNames from "classnames";
import { get } from "es-toolkit/compat";
import type { Paths } from "type-fest";
import icons from "@/foundations/icons";
import styles from "./Icon.module.scss";

type IconPath = Exclude<Paths<typeof icons>, keyof typeof icons>;

type Props = React.ComponentProps<"img"> & {
	icon: IconPath;
};

const Icon = ({ alt = "", className, icon, ...props }: Props) => (
	<img alt={alt} className={classNames(className, styles.icon)} src={get(icons, icon)} {...props} />
);

export default Icon;
export type { IconPath };

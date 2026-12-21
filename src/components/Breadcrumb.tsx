import styles from "./Breadcrumb.module.scss";
import Icon from "./Icon";

type Props = React.ComponentProps<"nav"> & {
	breadcrumbs?: {
		href: string;
		text: string;
	}[];
	navigationText?: string;
};

const Breadcrumb = ({ breadcrumbs = [], navigationText = "Breadcrumb", ...props }: Props) => (
	<nav aria-label={navigationText} {...props}>
		<ol className={styles.list}>
			{breadcrumbs.map((breadcrumb, index) => {
				const isLast = index === breadcrumbs.length - 1;

				return (
					<li key={breadcrumb.href + breadcrumb.text} className={styles.item}>
						<a aria-current={isLast ? "page" : undefined} className={styles.link} href={breadcrumb.href}>
							{breadcrumb.text}
						</a>

						{!isLast && <Icon className={styles.icon} icon="functional.arrowrightDefaultBlack" />}
					</li>
				);
			})}
		</ol>
	</nav>
);

export default Breadcrumb;

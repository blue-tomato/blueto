import classNames from "classnames";
import { useId, useState } from "react";
import styles from "./Accordion.module.scss";
import Icon from "./Icon";

type Item = {
	content: React.ReactNode;
	id?: string;
	title: string;
};

type Props = React.ComponentProps<"section"> & {
	allowMultiple?: boolean;
	background?: "grey" | "white";
	defaultOpen?: number[];
	headline?: string;
	headlineLevel?: 2 | 3 | 4;
	items: Item[];
};

const Accordion = ({
	allowMultiple = true,
	background = "white",
	className,
	defaultOpen = [],
	headline,
	headlineLevel = 2,
	items,
	...props
}: Props) => {
	const id = useId();
	const [openItems, setOpenItems] = useState(() => (allowMultiple ? defaultOpen : defaultOpen.slice(0, 1)));

	const Headline = `h${headlineLevel}` as const;
	const ItemHeading = `h${headline ? headlineLevel + 1 : headlineLevel}` as "h2" | "h3" | "h4" | "h5";

	const toggle = (index: number) =>
		setOpenItems((currentOpenItems) => {
			if (currentOpenItems.includes(index)) return currentOpenItems.filter((openIndex) => openIndex !== index);

			return allowMultiple ? [...currentOpenItems, index] : [index];
		});

	return (
		<section className={classNames(className, styles.wrapper, background === "grey" && styles.grey)} {...props}>
			<div className={styles.inner}>
				{headline && <Headline className={styles.headline}>{headline}</Headline>}

				<ul className={styles.list}>
					{items.map((item, index) => {
						const isOpen = openItems.includes(index);
						const triggerId = `${id}-trigger-${index}`;
						const panelId = `${id}-panel-${index}`;

						return (
							// oxlint-disable-next-line react/no-array-index-key -- open items are tracked by index, and titles can repeat
							<li key={item.id ?? index} className={classNames(styles.item, isOpen && styles.open)}>
								<ItemHeading className={styles.heading}>
									<button
										aria-controls={panelId}
										aria-expanded={isOpen}
										className={styles.trigger}
										id={triggerId}
										onClick={() => toggle(index)}
										type="button"
									>
										<span>{item.title}</span>
										<Icon className={styles.icon} icon="functional.arrowdownDefaultBlack" />
									</button>
								</ItemHeading>

								<div aria-labelledby={triggerId} className={styles.panel} id={panelId} role="region">
									<div className={styles.panelInner}>
										<div className={styles.content}>{item.content}</div>
									</div>
								</div>
							</li>
						);
					})}
				</ul>
			</div>
		</section>
	);
};

export default Accordion;

import classNames from "classnames";
import { forwardRef, type ReactNode, useId, useState } from "react";
import styles from "./Accordion.module.scss";
import Icon from "./Icon";

type AccordionItem = {
	content: ReactNode;
	id?: string;
	title: string;
};

type Props = React.HTMLAttributes<HTMLElement> & {
	allowMultiple?: boolean;
	background?: "white" | "grey";
	defaultOpen?: number[];
	headline?: string;
	headlineLevel?: 2 | 3 | 4;
	items: AccordionItem[];
};

const Accordion = forwardRef<HTMLElement, Props>(
	(
		{
			allowMultiple = true,
			background = "white",
			className,
			defaultOpen = [],
			headline,
			headlineLevel = 2,
			items,
			...props
		},
		ref,
	) => {
		const baseId = useId();
		const [openItems, setOpenItems] = useState<number[]>(() => (allowMultiple ? defaultOpen : defaultOpen.slice(0, 1)));

		const Headline = `h${headlineLevel}` as "h2" | "h3" | "h4";
		const ItemHeading = `h${headlineLevel + 1}` as "h3" | "h4" | "h5";

		const toggle = (index: number) =>
			setOpenItems((current) => {
				if (current.includes(index)) return current.filter((openIndex) => openIndex !== index);
				return allowMultiple ? [...current, index] : [index];
			});

		return (
			<section
				ref={ref}
				className={classNames(className, styles.wrapper, background === "grey" && styles.grey)}
				{...props}
			>
				<div className={styles.inner}>
					{headline && <Headline className={styles.headline}>{headline}</Headline>}

					<ul className={styles.list}>
						{items.map((item, index) => {
							const isOpen = openItems.includes(index);
							const triggerId = `${baseId}-trigger-${index}`;
							const panelId = `${baseId}-panel-${index}`;

							return (
								<li key={item.id ?? item.title} className={classNames(styles.item, isOpen && styles.open)}>
									<ItemHeading className={styles.heading}>
										<button
											type="button"
											id={triggerId}
											className={styles.trigger}
											aria-expanded={isOpen}
											aria-controls={panelId}
											onClick={() => toggle(index)}
										>
											<span>{item.title}</span>
											<Icon className={styles.icon} icon="functional.arrowdownDefaultBlack" alt="" />
										</button>
									</ItemHeading>

									<section id={panelId} aria-labelledby={triggerId} className={styles.panel}>
										<div className={styles.panelInner}>
											<div className={styles.content}>{item.content}</div>
										</div>
									</section>
								</li>
							);
						})}
					</ul>
				</div>
			</section>
		);
	},
);

export default Accordion;

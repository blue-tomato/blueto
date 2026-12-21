import styles from "./index.module.scss";

const items = Array.from({ length: 10 }, (_, index) => index + 1);

const ResponsiveExampleStory = () => (
	<div className={styles.wrapper}>
		<div className={styles.header}>Responsive Example</div>

		<div className={styles.subtitle}>Wrap</div>

		<div className={styles.wrap}>
			{items.map((item) => (
				<div key={item} className={styles.item}>
					Item {item}
				</div>
			))}
		</div>

		<div className={styles.subtitle}>Slider</div>

		<div className={styles.slider}>
			{items.map((item) => (
				<div key={item} className={styles.item}>
					Item {item}
				</div>
			))}
		</div>
	</div>
);

export default ResponsiveExampleStory;

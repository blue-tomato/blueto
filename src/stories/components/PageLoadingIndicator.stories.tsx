import { useEffect, useState } from "react";
import { PageLoadingIndicator } from "@/components";
import type { StoryMeta } from "@/types";
import styles from "./PageLoadingIndicator.stories.module.scss";

const Page = ({ loading }: { loading?: boolean }) => (
	<div className={styles.page}>
		<PageLoadingIndicator loading={loading} />
		<div className={styles.header}>
			<div className={styles.logo}>BLUE TOMATO</div>
			<div className={styles.nav}>
				<span>Snowboard</span>
				<span>Ski</span>
				<span>Skateboard</span>
			</div>
		</div>
		<div className={styles.content}>
			<h2 className={styles.title}>Product Listing</h2>
			<div className={styles.grid}>
				{[1, 2, 3, 4, 5, 6].map((placeholder) => (
					<div key={placeholder} className={styles.placeholder} />
				))}
			</div>
		</div>
	</div>
);

const Docs: StoryMeta<typeof PageLoadingIndicator> = {
	title: "BLUETO/components/PageLoadingIndicator",
	component: PageLoadingIndicator,
	args: {
		loading: true,
	},
	argTypes: {
		loading: { control: "boolean" },
	},
	parameters: {
		links: {
			confluence: "kQDrOQ",
		},
	},
};

const Default: StoryMeta<typeof PageLoadingIndicator> = {};

const FastPageLoad: StoryMeta<typeof PageLoadingIndicator> = {
	render: () => {
		const [loading, setLoading] = useState(true);

		useEffect(() => {
			const timeout = window.setTimeout(() => setLoading(false), 300);

			return () => window.clearTimeout(timeout);
		}, []);

		return <Page loading={loading} />;
	},
};

const SlowPageLoad: StoryMeta<typeof PageLoadingIndicator> = {
	render: () => {
		const [loading, setLoading] = useState(true);

		useEffect(() => {
			const timeout = window.setTimeout(() => setLoading(false), 2000);

			return () => window.clearTimeout(timeout);
		}, []);

		return <Page loading={loading} />;
	},
};

const WithPageContent: StoryMeta<typeof PageLoadingIndicator> = {
	render: (props) => <Page loading={props.loading} />,
};

export default Docs;
export { Default, FastPageLoad, SlowPageLoad, WithPageContent };

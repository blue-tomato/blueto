import { chunk } from "es-toolkit";
import { type ColorToken, styles as tokens } from "@/index";
import ColorTile from "./ColorTile";
import styles from "./index.module.scss";

const groups: { title: string; tokens: ColorToken[] }[] = [
	{ title: "Brand Colors", tokens: ["sky1", "blue1", "grey1", "white"] },
	{
		title: "Semantic Colors",
		tokens: ["sky", "blue", "petrol", "mint", "green", "yellow", "red"].flatMap((family) =>
			[1, 2, 3, 4].map((step) => `${family}${step}` as ColorToken),
		),
	},
	{ title: "Greyscale", tokens: ["grey1", "grey2", "grey3", "grey4"] },
	{
		title: "Teaser Colors",
		tokens: [
			"blue2",
			"blue3",
			"sky2",
			"sky3",
			"petrol2",
			"petrol3",
			"mint2",
			"mint3",
			"green2",
			"green3",
			"cyprus2",
			"cyprus3",
			"olive2",
			"olive3",
			"almond2",
			"almond3",
			"purple2",
			"purple3",
			"redpurple2",
			"redpurple3",
			"rustyred2",
			"rustyred3",
			"red2",
			"red3",
			"yellow2",
			"yellow3",
			"coral2",
			"coral3",
			"lemonlime2",
			"lemonlime3",
			"grey2",
			"grey3",
		],
	},
];

const toVariableName = (token: ColorToken) => `$${token.replace("lemonlime", "lemon-lime").replace(/(\d)$/, "-$1")}`;

const ColorsStory = () => (
	<div className={styles.wrapper}>
		<div className={styles.header}>Colors (click to copy)</div>

		{groups.map((group) => (
			<div key={group.title} className={styles.group}>
				<div className={styles.subtitle}>{group.title}</div>

				{chunk(group.tokens, 4).map((row) => (
					<div key={row.join()} className={styles.row}>
						{row.map((token) => (
							<ColorTile key={token} color={tokens[token]} name={toVariableName(token)} />
						))}
					</div>
				))}
			</div>
		))}
	</div>
);

export default ColorsStory;

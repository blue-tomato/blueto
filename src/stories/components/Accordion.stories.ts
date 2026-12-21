import { Accordion } from "@/components";
import type { StoryMeta } from "@/types";

const items = [
	{
		title: "Wie funktionieren die Deals?",
		content: "Kombiniere die markierten Produkte eines Looks im Warenkorb – der Deal-Preis wird automatisch berechnet.",
	},
	{
		title: "Was muss ich kombinieren?",
		content: "Welche Produkte zum Deal gehören, siehst du direkt am Look bzw. am Produkt.",
	},
	{
		title: "Was passiert bei einer Retoure?",
		content: "Retournierst du einen Teil des Deals, wird der Rabatt anteilig neu berechnet.",
	},
	{
		title: "Gilt der Rabatt automatisch oder brauche ich einen Code?",
		content:
			"Automatisch reduzierte Deals (z. B. Bundles und Sets) werden dir direkt im Warenkorb mit dem reduzierten Preis angezeigt – du musst nichts weiter eintragen. Bei Voucher Deals brauchst du zusätzlich einen Gutscheincode, den du beim Bezahlvorgang im dafür vorgesehenen Feld eingibst, damit der Rabatt wirksam wird.",
	},
];

const Docs: StoryMeta<typeof Accordion> = {
	title: "BLUETO/components/Accordion",
	component: Accordion,
	args: {
		allowMultiple: true,
		background: "white",
		defaultOpen: [0],
		headline: "FAQs",
		headlineLevel: 2,
		items,
	},
	argTypes: {
		allowMultiple: {
			description: "Several items can be open at the same time. With `false`, opening an item closes the open item.",
		},
		background: {
			control: "radio",
			options: ["white", "grey"],
			description: "Background color of the accordion. `grey` is `grey-4`.",
		},
		defaultOpen: {
			description: "Indexes of the items that are open on first render.",
		},
		headline: {
			description: "Optional headline above the questions, for example “FAQs”.",
		},
		headlineLevel: {
			control: "radio",
			options: [2, 3, 4],
			description: "Heading level of the headline. The questions get this level + 1, or this level without a headline.",
		},
		items: {
			description: "Questions and answers. `content` is a `ReactNode`, thus you can use links and lists.",
		},
	},
};

const Default: StoryMeta<typeof Accordion> = {};

const Grey: StoryMeta<typeof Accordion> = {
	args: {
		background: "grey",
	},
};

const SingleOpen: StoryMeta<typeof Accordion> = {
	args: {
		allowMultiple: false,
	},
};

const WithoutHeadline: StoryMeta<typeof Accordion> = {
	args: {
		headline: undefined,
	},
};

export default Docs;
export { Default, Grey, SingleOpen, WithoutHeadline };

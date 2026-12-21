import { readFileSync } from "node:fs";

type Section = {
	category: string;
	entries: string[];
};

type Release = {
	body: string;
	changes: Section[];
	date: string;
	heading: number;
	highlights: string[];
	version: string;
	yanked: boolean;
};

type Changelog = {
	releases: Release[];
};

type Locate = (index: number, message: string) => Error;

const categories = ["Added", "Changed", "Deprecated", "Removed", "Fixed", "Security"];

const headingPattern = /^## \[([^\]]+)\] - (\d{4}-\d{2}-\d{2})( \[YANKED\])?$/;

const highlights = "Highlights";

const source = new URL("../CHANGELOG.md", import.meta.url);

const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

const isDay = (date: string) => {
	const parsed = new Date(`${date}T00:00:00Z`);

	return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
};

const successors = (version: string) => {
	const [major = 0, minor = 0, patch = 0] = version.split(".").map(Number);

	return [`${major}.${minor}.${patch + 1}`, `${major}.${minor + 1}.0`, `${major + 1}.0.0`];
};

const trimBlankLines = (lines: string[]) => {
	const first = lines.findIndex((line) => line.trim() !== "");
	const last = lines.findLastIndex((line) => line.trim() !== "");

	return first === -1 ? [] : lines.slice(first, last + 1);
};

const openRelease = (line: string, index: number, locate: Locate): Release => {
	if (line === "## [Unreleased]")
		throw locate(index, "an [Unreleased] section: a section is a release, so there is nowhere to park an entry");

	const match = headingPattern.exec(line);

	if (!match) throw locate(index, `expected "## [X.Y.Z] - YYYY-MM-DD", got "${line}"`);

	const [, version = "", date = "", yanked] = match;

	if (!versionPattern.test(version))
		throw locate(index, `[${version}] is not a version npm takes: three numbers, and no pre-release`);
	if (!isDay(date)) throw locate(index, `[${version}] is dated ${date}, which is not a day`);

	return { body: "", changes: [], date, heading: index, highlights: [], version, yanked: yanked !== undefined };
};

const parse = (path: string, text: string): Changelog => {
	const locate: Locate = (index, message) => new Error(`${path}:${index + 1}: ${message}`);
	const lines = text.replaceAll("\r\n", "\n").split("\n");

	if (lines[0] !== "# Changelog") throw locate(0, 'the file must start with "# Changelog"');

	const releases: Release[] = [];
	let body: string[] = [];
	let entryCount = 0;
	let categoryIndex = -1;
	let current: Release | undefined;
	let openSection = "";
	let openSectionLine = 0;

	const entriesOf = (release: Release) =>
		openSection === highlights ? release.highlights : (release.changes.at(-1)?.entries ?? []);

	const closeSection = (release: Release) => {
		if (openSection && entryCount === 0)
			throw locate(openSectionLine, `${openSection} in [${release.version}] has no entries`);
	};

	const closeRelease = () => {
		if (!current) return;

		closeSection(current);

		if (current.changes.length === 0) {
			if (current.highlights.length > 0)
				throw locate(
					current.heading,
					`[${current.version}] is ${highlights} and nothing else: each of them restates an entry below it`,
				);

			throw locate(current.heading, `[${current.version}] has no entries`);
		}

		releases.push({ ...current, body: trimBlankLines(body).join("\n") });
		body = [];
		entryCount = 0;
		categoryIndex = -1;
		current = undefined;
		openSection = "";
	};

	for (const [index, line] of lines.entries()) {
		if (line.startsWith("## ")) {
			closeRelease();
			current = openRelease(line, index, locate);
			continue;
		}

		const release = current;

		if (!release) continue;

		if (line.startsWith("### ")) {
			const name = line.slice(4);

			closeSection(release);

			if (name === highlights) {
				if (release.highlights.length > 0) throw locate(index, `a second ${highlights} in [${release.version}]`);
				if (categoryIndex >= 0)
					throw locate(
						index,
						`${highlights} in [${release.version}] belongs above ${categories[categoryIndex]}: a release says what it is about before what moved`,
					);
			} else {
				const nextCategoryIndex = categories.indexOf(name);

				if (nextCategoryIndex < 0)
					throw locate(index, `"${name}" is not ${highlights} or one of ${categories.join(", ")}`);
				if (nextCategoryIndex <= categoryIndex)
					throw locate(
						index,
						`${name} in [${release.version}] belongs above ${categories[categoryIndex]}: the order is ${categories.join(", ")}`,
					);

				categoryIndex = nextCategoryIndex;
				release.changes.push({ category: name, entries: [] });
			}

			body.push(line);
			entryCount = 0;
			openSection = name;
			openSectionLine = index;
		} else if (line.startsWith("- ")) {
			if (!openSection) throw locate(index, `entry in [${release.version}] sits outside a section`);

			const entry = line.slice(2).trim();

			if (!entry) throw locate(index, `empty entry in [${release.version}]`);

			body.push(line);
			entryCount++;
			entriesOf(release).push(entry);
		} else if (line.trim() === "") {
			body.push(line);
		} else if (line.startsWith("  ") && entryCount > 0) {
			const entries = entriesOf(release);

			body.push(line);
			entries[entries.length - 1] += ` ${line.trim()}`;
		} else {
			throw locate(index, `unexpected line in [${release.version}]: "${line}"`);
		}
	}

	closeRelease();

	for (const [index, older] of releases.entries()) {
		const newer = releases[index - 1];

		if (newer && !successors(older.version).includes(newer.version))
			throw locate(
				newer.heading,
				`[${newer.version}] does not follow [${older.version}], which is followed by ${successors(older.version).join(", ")}`,
			);
	}

	return { releases };
};

const read = () => parse("CHANGELOG.md", readFileSync(source, "utf8"));

const releasable = (changelog: Changelog) => {
	const [newest] = changelog.releases;

	return newest?.yanked ? undefined : newest;
};

if (import.meta.main) {
	try {
		const release = releasable(read());

		if (process.argv.includes("--notes")) {
			if (!release) throw new Error("CHANGELOG.md names no version to release");

			console.log(release.body);
		} else if (release) {
			console.log(release.version);
		}
	} catch (error) {
		console.error(`changelog: ${error instanceof Error ? error.message : error}`);
		process.exit(1);
	}
}

export { parse, read, releasable };
export type { Changelog, Release, Section };

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parse, read, releasable } from "./changelog.ts";

const document = (...sections: string[]) =>
	`# Changelog\n\nProse above the first section is not part of any release.\n\n${sections.join("\n\n")}\n`;

const shipped = `## [1.4.0] - 2026-08-19

### Added

- A prop for the thing.

### Fixed

- The thing no longer does the other thing.`;

const rejects = (text: string, message: RegExp) => assert.throws(() => parse("CHANGELOG.md", text), message);

describe("parse", () => {
	it("reads a release", () => {
		const [release] = parse("CHANGELOG.md", document(shipped)).releases;

		assert.equal(release?.version, "1.4.0");
		assert.equal(release?.date, "2026-08-19");
		assert.equal(release?.yanked, false);
		assert.deepEqual(release?.changes, [
			{ category: "Added", entries: ["A prop for the thing."] },
			{ category: "Fixed", entries: ["The thing no longer does the other thing."] },
		]);
		assert.equal(release?.body, shipped.split("\n").slice(1).join("\n").trim());
		assert.deepEqual(release?.highlights, []);
	});

	it("reads what a release is about apart from what moved, and publishes both", () => {
		const [release] = parse(
			"CHANGELOG.md",
			document(`## [1.4.0] - 2026-08-19

### Highlights

- **The thing** - what it lets somebody do, described at a length that the
  author chose to wrap.

### Added

- A prop for the thing.`),
		).releases;

		assert.deepEqual(release?.highlights, [
			"**The thing** - what it lets somebody do, described at a length that the author chose to wrap.",
		]);
		assert.deepEqual(release?.changes, [{ category: "Added", entries: ["A prop for the thing."] }]);
		assert.ok(release?.body.startsWith("### Highlights\n"));
	});

	it("folds a wrapped entry into one line", () => {
		const [release] = parse(
			"CHANGELOG.md",
			document("## [1.4.0] - 2026-08-19\n\n### Added\n\n- A sentence\n  broken across lines."),
		).releases;

		assert.deepEqual(release?.changes[0]?.entries, ["A sentence broken across lines."]);
	});

	it("accepts every step a version may take", () => {
		const releases = [
			"## [2.0.0] - 2026-08-21\n\n### Added\n\n- A thing.",
			"## [1.5.0] - 2026-08-20\n\n### Added\n\n- A thing.",
			"## [1.4.1] - 2026-08-19\n\n### Fixed\n\n- A thing.",
			"## [1.4.0] - 2026-08-18\n\n### Added\n\n- A thing.",
		];

		assert.deepEqual(
			parse("CHANGELOG.md", document(...releases)).releases.map((release) => release.version),
			["2.0.0", "1.5.0", "1.4.1", "1.4.0"],
		);
	});

	it("rejects a file that is not a changelog", () => {
		rejects("# Release notes\n", /must start with "# Changelog"/);
	});

	it("rejects an [Unreleased] section", () => {
		rejects(document("## [Unreleased]\n\n### Added\n\n- Someday."), /nowhere to park an entry/);
	});

	it("rejects a version npm does not take as a release", () => {
		rejects(document("## [1.4.0-rc.1] - 2026-08-19\n\n### Added\n\n- A thing."), /no pre-release/);
		rejects(document("## [1.4] - 2026-08-19\n\n### Added\n\n- A thing."), /no pre-release/);
	});

	it("rejects a date that is not a day", () => {
		rejects(document("## [1.4.0] - 2026-02-30\n\n### Added\n\n- A thing."), /not a day/);
	});

	it("rejects a category outside the six, or out of order", () => {
		rejects(document("## [1.4.0] - 2026-08-19\n\n### Improved\n\n- A thing."), /is not Highlights or one of Added/);
		rejects(
			document("## [1.4.0] - 2026-08-19\n\n### Fixed\n\n- A thing.\n\n### Added\n\n- Another."),
			/Added in \[1\.4\.0\] belongs above Fixed/,
		);
	});

	it("rejects a section with nothing in it", () => {
		rejects(
			document("## [1.4.0] - 2026-08-19\n\n### Added\n\n### Fixed\n\n- A thing."),
			/Added in \[1\.4\.0\] has no entries/,
		);
		rejects(document("## [1.4.0] - 2026-08-19"), /\[1\.4\.0\] has no entries/);
		rejects(document("## [1.4.0] - 2026-08-19\n\n### Added\n\n- "), /empty entry in \[1\.4\.0\]/);
	});

	it("rejects highlights anywhere but first, twice, empty, or alone", () => {
		rejects(
			document("## [1.4.0] - 2026-08-19\n\n### Added\n\n- A thing.\n\n### Highlights\n\n- **It** - does."),
			/Highlights in \[1\.4\.0\] belongs above Added/,
		);
		rejects(
			document(
				"## [1.4.0] - 2026-08-19\n\n### Highlights\n\n- One.\n\n### Highlights\n\n- Two.\n\n### Added\n\n- A thing.",
			),
			/a second Highlights in \[1\.4\.0\]/,
		);
		rejects(
			document("## [1.4.0] - 2026-08-19\n\n### Highlights\n\n### Added\n\n- A thing."),
			/Highlights in \[1\.4\.0\] has no entries/,
		);
		rejects(
			document("## [1.4.0] - 2026-08-19\n\n### Highlights\n\n- **It** - does."),
			/\[1\.4\.0\] is Highlights and nothing else/,
		);
	});

	it("rejects an entry outside a section, and a line that is neither", () => {
		rejects(document("## [1.4.0] - 2026-08-19\n\n- A thing."), /sits outside a section/);
		rejects(
			document("## [1.4.0] - 2026-08-19\n\n### Added\n\n- A thing.\n\nA paragraph."),
			/unexpected line in \[1\.4\.0\]/,
		);
	});

	it("rejects a version that does not follow the one below it", () => {
		const older = "## [1.4.0] - 2026-08-18\n\n### Added\n\n- A thing.";
		const skips = "## [1.6.0] - 2026-08-19\n\n### Added\n\n- Another.";
		const repeats = "## [1.4.0] - 2026-08-19\n\n### Added\n\n- Another.";

		rejects(document(skips, older), /\[1\.6\.0\] does not follow \[1\.4\.0\].*1\.4\.1, 1\.5\.0, 2\.0\.0/);
		rejects(document(repeats, older), /does not follow/);
		rejects(document(older, skips), /does not follow/);
	});
});

describe("releasable", () => {
	it("releases the newest version, and nothing when it is yanked", () => {
		assert.equal(releasable(parse("CHANGELOG.md", document(shipped)))?.version, "1.4.0");
		assert.equal(
			releasable(parse("CHANGELOG.md", document("## [1.4.0] - 2026-08-19 [YANKED]\n\n### Fixed\n\n- Never mind."))),
			undefined,
		);
	});

	it("releases nothing from a file without sections", () => {
		const changelog = parse("CHANGELOG.md", "# Changelog\n");

		assert.deepEqual(changelog.releases, []);
		assert.equal(releasable(changelog), undefined);
	});
});

describe("the repository's changelog", () => {
	it("parses", () => {
		assert.doesNotThrow(read);
	});
});

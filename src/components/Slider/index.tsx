import classNames from "classnames";
import { debounce } from "es-toolkit";
import { Children, useEffect, useRef, useState } from "react";
import styles from "./index.module.scss";
import NavigationButton from "./NavigationButton";

type Props = React.ComponentProps<"section"> & {
	columns?: 4 | 5;
	gap?: number;
	label?: string;
	mobileColumns?: 1 | 2 | 3;
	mobileGap?: number;
	nextText?: string;
	previousText?: string;
};

const Slider = ({
	children,
	className,
	columns = 5,
	gap = 16,
	label,
	mobileColumns = 2,
	mobileGap = 8,
	nextText = "Next items",
	previousText = "Previous items",
	...props
}: Props) => {
	const trackRef = useRef<HTMLUListElement>(null);
	const viewportRef = useRef<HTMLDivElement>(null);
	const [canScrollPrevious, setCanScrollPrevious] = useState(false);
	const [canScrollNext, setCanScrollNext] = useState(false);
	const slideCount = Children.count(children);

	useEffect(() => {
		const track = trackRef.current;
		const viewport = viewportRef.current;

		if (!track || !viewport || slideCount === 0) return undefined;

		const updateScrollState = () => {
			setCanScrollPrevious(track.scrollLeft > 2);
			setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
		};

		const updateNavigationTop = () => {
			const firstMedia = track.querySelector<HTMLElement>("img, picture, video");

			if (!firstMedia) {
				viewport.style.removeProperty("--slider-navigation-top");

				return;
			}

			const mediaRect = firstMedia.getBoundingClientRect();

			viewport.style.setProperty(
				"--slider-navigation-top",
				`${mediaRect.top - track.getBoundingClientRect().top + mediaRect.height / 2}px`,
			);
		};

		const handleScroll = debounce(updateScrollState, 50);
		const resizeObserver = new ResizeObserver(() =>
			requestAnimationFrame(() => {
				updateScrollState();
				updateNavigationTop();
			}),
		);

		resizeObserver.observe(track);
		for (const slide of track.children) resizeObserver.observe(slide);
		track.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			resizeObserver.disconnect();
			handleScroll.cancel();
			track.removeEventListener("scroll", handleScroll);
		};
	}, [slideCount]);

	const scroll = (direction: "next" | "previous") => {
		const track = trackRef.current;

		if (!track) return;

		track.scrollBy({
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
			left: direction === "next" ? track.clientWidth : -track.clientWidth,
		});
	};

	return (
		<section aria-label={label} className={classNames(className, styles.wrapper)} {...props}>
			<div ref={viewportRef} className={styles.viewport}>
				<ul
					ref={trackRef}
					className={styles.track}
					style={
						{
							"--slider-columns": columns,
							"--slider-gap": `${gap}px`,
							"--slider-mobile-columns": mobileColumns,
							"--slider-mobile-gap": `${mobileGap}px`,
						} as React.CSSProperties
					}
				>
					{Children.map(children, (child) => (
						<li className={styles.slide}>{child}</li>
					))}
				</ul>

				{(canScrollPrevious || canScrollNext) && (
					<>
						<NavigationButton
							className={styles.previous}
							direction="previous"
							disabled={!canScrollPrevious}
							label={previousText}
							onClick={() => scroll("previous")}
						/>
						<NavigationButton
							className={styles.next}
							direction="next"
							disabled={!canScrollNext}
							label={nextText}
							onClick={() => scroll("next")}
						/>
					</>
				)}
			</div>
		</section>
	);
};

export default Slider;

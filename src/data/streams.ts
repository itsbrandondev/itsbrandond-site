import type { ImageMetadata } from "astro";

import thumb20260726 from "../assets/streams/2026-07-26-1kKzDDXkmarJv.jpg";
import thumb20260727 from "../assets/streams/2026-07-27-1XxyggvvPOgGM.jpg";
import thumb20260729 from "../assets/streams/2026-07-29-1oJMvvwDlXWxQ.jpg";
import thumb20260731 from "../assets/streams/2026-07-31-1RKZzzdjaDwKB.jpg";
import thumb20260806 from "../assets/streams/2026-08-06-1DGLddznbmoGm.jpg";
import thumb20260812 from "../assets/streams/2026-08-12-1nxnRBRAVVwxO.jpg";
import thumb20260816 from "../assets/streams/2026-08-16-1mxPaZWeQZYKN.jpg";
import thumb20260818 from "../assets/streams/2026-08-18-1qKVmyvoMyPxB.jpg";
import thumb20260821 from "../assets/streams/2026-08-21-1MJgNbzEDpkGL.jpg";
import thumb20260825 from "../assets/streams/2026-08-25-1XxygwnOgEkGM.jpg";
import thumb20260831 from "../assets/streams/2026-08-31-1AKEmvndoqYKL.jpg";
import thumb20260905 from "../assets/streams/2026-09-05-1XGygwLwRodxM.jpg";
import thumb20260910 from "../assets/streams/2026-09-10-1qKVmyWnVdMxB.jpg";
import thumb20260925 from "../assets/streams/2026-09-25-1dGYlaoXpdLKX.jpg";
import thumb20261003 from "../assets/streams/2026-10-03-1yGBePAXpOnKN.jpg";
import thumb20261009 from "../assets/streams/2026-10-09-1nJOLQqwDqkxR.jpg";
import thumb20261012 from "../assets/streams/2026-10-12-1dKrPrBEpoYJX.jpg";
import thumb20261106 from "../assets/streams/2026-11-06-2KoXXMrbYNAryo.jpg";
import thumb20261127 from "../assets/streams/2026-11-27-2ybYdedQRjkJgX.jpg";

export interface Stream {
	/** X broadcast ID: the last path segment of x.com/i/broadcasts/<id>. */
	id: string;
	/** Broadcast date, ISO 8601. Also the VideoObject uploadDate. */
	date: string;
	/**
	 * Title as published on X, emoji included, with runs of whitespace
	 * collapsed to one space. Never reworded.
	 */
	title: string;
	/**
	 * Replay runtime for readers: the archived master's decoded length,
	 * floored to the second, as "2h 04m", or "35m" under an hour.
	 */
	duration: string;
	/**
	 * The same runtime in ISO 8601 for VideoObject, hours omitted when zero:
	 * "PT2H4M52S", "PT35M43S".
	 */
	durationIso: string;
	/**
	 * Display name of a live guest as the show's own record states it. Absent
	 * when there was none.
	 */
	guest?: string;
	/** Full replay frame. See the note at the bottom of this file. */
	thumbnail: ImageMetadata;
}

/**
 * A broadcast that is scheduled but has not aired, so it has no runtime and no
 * replay frame to crop a thumbnail from. Deliberately not a Stream with three
 * optional fields: the two are different things, and the type is what stops a
 * page rendering "undefined" where a duration should be.
 */
export interface UpcomingStream {
	/** X broadcast ID, same as a Stream's. */
	id: string;
	/**
	 * Scheduled start as an absolute instant, ISO 8601 with an offset. The
	 * embed draws its own countdown and start time from this, localized to the
	 * viewer, so the offset here is what keeps the page's own rendering of it
	 * in agreement with the card for a reader in another timezone.
	 */
	startsAt: string;
}

/**
 * The next scheduled broadcast, or null when nothing is scheduled. When set it
 * takes the player slot on /live and every entry in `streams` below moves
 * into the archive.
 *
 * After it airs: clear this back to null and add it to `streams` with its real
 * runtime and a thumbnail. The broadcast ID does not change when a stream goes
 * from scheduled to live to replay, so the embed follows it through all three
 * states on its own and nothing breaks in the window before that edit lands.
 */
export const upcomingStream: UpcomingStream | null = null;

/**
 * Every stream, newest first. The show pipeline adds each entry at the top,
 * with its thumbnail in src/assets/streams/ and the /live/ lastmod bump in
 * pages.ts, from its own record of the broadcast; nothing here is typed by
 * hand. The page picks up the newest one automatically.
 */
export const streams: Stream[] = [
	{
		id: "2ybYdedQRjkJgX",
		date: "2026-11-27",
		title: "CANTON NETWORK DEV FRIDAY VIBES 🧠",
		duration: "2h 02m",
		durationIso: "PT2H2M11S",
		guest: "Jatin Pandya",
		thumbnail: thumb20261127,
	},
	{
		id: "2KoXXMrbYNAryo",
		date: "2026-11-06",
		title: "HELP I AM CANTON PILLED 💊",
		duration: "2h 35m",
		durationIso: "PT2H35M38S",
		thumbnail: thumb20261106,
	},
	{
		id: "1dKrPrBEpoYJX",
		date: "2026-10-12",
		title: "HEDERA LAWSUITS + BUILDERS STARVING + HBAR HEALING NEEDED",
		duration: "1h 48m",
		durationIso: "PT1H48M24S",
		thumbnail: thumb20261012,
	},
	{
		id: "1nJOLQqwDqkxR",
		date: "2026-10-09",
		title:
			"BREAKING: CRYPTO 🥤 SUPER DUPER INTELLIGENCE 🥤 SITUATION MONITORING",
		duration: "2h 26m",
		durationIso: "PT2H26M32S",
		thumbnail: thumb20261009,
	},
	{
		id: "1yGBePAXpOnKN",
		date: "2026-10-03",
		title: "HBARBARIANS MAD AT ME 🫪 AI ASSISTANTS SUCK",
		duration: "3h 17m",
		durationIso: "PT3H17M39S",
		guest: "Ken Anderson",
		thumbnail: thumb20261003,
	},
	{
		id: "1dGYlaoXpdLKX",
		date: "2026-09-25",
		title: "HEDERA 2027 VISION 😤 META + ANTHROPIC SO BACK 😤 WTF IS CANTON",
		duration: "2h 23m",
		durationIso: "PT2H23M58S",
		thumbnail: thumb20260925,
	},
	{
		id: "1qKVmyWnVdMxB",
		date: "2026-09-10",
		title: "HBAR BUILDERS ARE UNSTOPPABLE + APPLE COULD WIN AI",
		duration: "1h 55m",
		durationIso: "PT1H55M52S",
		thumbnail: thumb20260910,
	},
	{
		id: "1XGygwLwRodxM",
		date: "2026-09-05",
		title: "HEDERA 🫪 ALL HYPE & NO SUBSTANCE?",
		duration: "2h 04m",
		durationIso: "PT2H4M52S",
		thumbnail: thumb20260905,
	},
	{
		id: "1AKEmvndoqYKL",
		date: "2026-08-31",
		title: "DEAD PIXELS NEON MINT + HBAR NEWS + AI SLOP",
		duration: "2h 34m",
		durationIso: "PT2H34M49S",
		guest: "The founders of Dead Pixels",
		thumbnail: thumb20260831,
	},
	{
		id: "1XxygwnOgEkGM",
		date: "2026-08-25",
		title: "HEDERA GC MEMBER TIER LIST (RANKING) + AI BUILDING",
		duration: "2h 36m",
		durationIso: "PT2H36M3S",
		thumbnail: thumb20260825,
	},
	{
		id: "1MJgNbzEDpkGL",
		date: "2026-08-21",
		title: "HBAR MARKETING WAR ROOM",
		duration: "3h 09m",
		durationIso: "PT3H9M52S",
		thumbnail: thumb20260821,
	},
	{
		id: "1qKVmyvoMyPxB",
		date: "2026-08-18",
		title: "KING SOLOMON CHATS + HBAR NEWS + AI BUILDING",
		duration: "2h 07m",
		durationIso: "PT2H7M53S",
		guest: "Ryan Solomon",
		thumbnail: thumb20260818,
	},
	{
		id: "1mxPaZWeQZYKN",
		date: "2026-08-16",
		title: "HEDERA REDDIT TRENCHES + AI BUILDING",
		duration: "1h 52m",
		durationIso: "PT1H52M47S",
		guest: "Rob Allen",
		thumbnail: thumb20260816,
	},
	{
		id: "1nxnRBRAVVwxO",
		date: "2026-08-12",
		title: "BULLISH ON HBAR + BEARISH ON HEDERA",
		duration: "2h 35m",
		durationIso: "PT2H35M9S",
		thumbnail: thumb20260812,
	},
	{
		id: "1DGLddznbmoGm",
		date: "2026-08-06",
		title: "I TRY EVERY HEDERA APP",
		duration: "2h 07m",
		durationIso: "PT2H7M8S",
		thumbnail: thumb20260806,
	},
	{
		id: "1RKZzzdjaDwKB",
		date: "2026-07-31",
		title: "🫪 AI NEWS, BUILDING, CRYPTO, SLOPWATCH, HBAR 🫪",
		duration: "2h 40m",
		durationIso: "PT2H40M20S",
		thumbnail: thumb20260731,
	},
	{
		id: "1oJMvvwDlXWxQ",
		date: "2026-07-29",
		title: "MONITORING THE SITUATION (AND BUILDING)",
		duration: "2h 15m",
		durationIso: "PT2H15M54S",
		thumbnail: thumb20260729,
	},
	{
		id: "1XxyggvvPOgGM",
		date: "2026-07-27",
		title: "LO-FI SLOP TO GET ANXIOUS TO",
		duration: "2h 07m",
		durationIso: "PT2H7M56S",
		thumbnail: thumb20260727,
	},
	{
		id: "1kKzDDXkmarJv",
		date: "2026-07-26",
		title: "IF YOURE READING THIS ITS TOO EARLY",
		duration: "35m",
		durationIso: "PT35M43S",
		thumbnail: thumb20260726,
	},
];

/** The stream that gets the player. Always the newest. */
export const latestStream = streams[0];

/** Public replay page. Works logged out. */
export const broadcastUrl = (id: string): string =>
	`https://x.com/i/broadcasts/${id}`;

/**
 * The player X's own embed widget points at. Used directly rather than via
 * platform.x.com/widgets.js, whose broadcast path renders a 0x0 iframe: it
 * waits on a size handshake that never arrives. Hand-writing the iframe also
 * avoids the widget's 550px width cap and loads no third-party script.
 * dnt=true opts out of tracking. Always pair it with a visible link to
 * broadcastUrl so the section degrades to a working link, never a blank box.
 */
export const embedUrl = (id: string): string =>
	`https://studio.x.com/embed/broadcast/${id}?dnt=true`;

/** Jul 31, 2026 */
export const formatDate = (iso: string): string =>
	new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		timeZone: "UTC",
	});

/**
 * Aug 6, 2026 at 2:00 PM EDT. For a scheduled start, where the clock time is
 * the point and a bare date is not actionable.
 *
 * Rendered in the show's own timezone with the zone named, not in the reader's:
 * this is built once at deploy time, so it cannot know who is reading, and an
 * unlabeled time would be read as local and be wrong for most people. The
 * embed's card localizes properly on its own; this is the honest static
 * fallback for when that third-party iframe is blocked or slow.
 */
export const formatStartsAt = (iso: string): string => {
	const at = new Date(iso);
	const zone = "America/Toronto";
	const date = at.toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		timeZone: zone,
	});
	const time = at.toLocaleTimeString("en-US", {
		hour: "numeric",
		minute: "2-digit",
		timeZone: zone,
		timeZoneName: "short",
	});
	return `${date} at ${time}`;
};

/*
 * Thumbnails: the full 1920x1080 replay frame, screen share and webcam inset
 * both included, taken at the midpoint of the stream's second chapter (the
 * first chapter is the pre-show). The show pipeline extracts it from the
 * archived master with `ffmpeg -ss <t> -i <master> -frames:v 1 -q:v 2
 * <date>-<id>.jpg`; a different frame is chosen at that step, never by
 * re-cutting here.
 */

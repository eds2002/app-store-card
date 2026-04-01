export type StoryVariant = "journal" | "stem" | "garden" | "habits";

export type StoryRecord = {
	detailBody: string;
	detailSubtitle: string;
	detailTitle: string;
	eyebrow: string;
	highlights: string[];
	id: string;
	sectionSubtitle: string;
	sectionTitle: string;
	subtitle: string;
	title: string;
	variant: StoryVariant;
};

export const stories: StoryRecord[] = [
	{
		id: "journal-your-way",
		sectionTitle: "From the Editors",
		sectionSubtitle: "Quiet tools for reflection and reset.",
		variant: "journal",
		eyebrow: "FROM THE EDITORS",
		title: "Journal Your Way",
		subtitle: "Apps to help your daily reflection.",
		detailTitle: "Find a journaling rhythm that actually fits.",
		detailSubtitle: "Prompts, quick notes, and calmer ways to check in with yourself.",
		detailBody:
			"Some days you want a blank page. Some days you want structure. These apps make it easier to capture thoughts, track how you are feeling, and build a reflective routine without turning it into homework.",
		highlights: ["Daily prompts", "Mood tracking", "Voice notes"],
	},
	{
		id: "make-stem-learning-fun",
		sectionTitle: "Get Schooled",
		sectionSubtitle: "Academics, extracurriculars, and more.",
		variant: "stem",
		eyebrow: "FOR KIDS",
		title: "Make STEM\nLearning Fun",
		subtitle: "Give children a head start with these apps.",
		detailTitle: "The best learning apps make curiosity the point.",
		detailSubtitle: "Hands-on science, early coding, and kid-friendly problem solving.",
		detailBody:
			"These picks lean into experimentation. Think building, observing, testing, and tinkering. The goal is not just memorizing facts, but making discovery feel playful enough that kids want to keep going.",
		highlights: ["Science play", "Early coding", "Puzzle logic"],
	},
	{
		id: "grow-something-small",
		sectionTitle: "Fresh Starts",
		sectionSubtitle: "Small hobbies worth keeping around.",
		variant: "garden",
		eyebrow: "AT HOME",
		title: "Grow Something\nSmall",
		subtitle: "Start with herbs, succulents, and easy wins.",
		detailTitle: "Plant care gets easier when the reminders are gentle.",
		detailSubtitle: "Water schedules, sunlight cues, and beginner-friendly guides.",
		detailBody:
			"If you want the satisfaction of keeping something alive without a steep learning curve, start small. These apps help with timing, identification, and the small habits that turn a windowsill into a routine.",
		highlights: ["Water schedules", "Light tips", "Plant ID"],
	},
	{
		id: "study-better-not-longer",
		sectionTitle: "Back to Basics",
		sectionSubtitle: "Simple routines that actually stick.",
		variant: "habits",
		eyebrow: "BETTER HABITS",
		title: "Study Better,\nNot Longer",
		subtitle: "Simple tools for focus, lists, and momentum.",
		detailTitle: "The right productivity tools reduce friction first.",
		detailSubtitle: "Timers, clear task lists, and just enough structure to keep moving.",
		detailBody:
			"When studying feels heavy, the best apps usually do less, not more. A visible plan, a timer you trust, and a short list you can actually finish will get you further than an overbuilt system.",
		highlights: ["Focus timers", "Planning", "Momentum"],
	},
];

export function getStoryById(id: string | string[] | null | undefined) {
	const target = Array.isArray(id) ? id[0] : id;

	if (!target) {
		return stories[0];
	}

	return stories.find((story) => story.id === target) ?? stories[0];
}

import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Transition from "react-native-screen-transitions";
import { StoryCard } from "@/components/story-card";
import { stories } from "@/lib/story-data";
import { StoryId } from "./_layout";

export default function Index() {
	const insets = useSafeAreaInsets();

	return (
		<ScrollView
			showsVerticalScrollIndicator={false}
			style={styles.screen}
			contentContainerStyle={[
				styles.content,
				{
					paddingTop: insets.top + 18,
					paddingBottom: insets.bottom + 40,
				},
			]}
		>
			<View style={styles.pageHeader}>
				<Text style={styles.pageTitle}>Today</Text>
				<Text style={styles.pageSubtitle}>
					A quieter feed of editorial cards to tune the motion and transitions.
				</Text>
			</View>

			{stories.map((story) => {
				const onHandleStoryPress = () => {
					StoryId.set(story.id); // <--- set the story id
					router.navigate(`/story/${story.id}`);
				};

				return (
					<View key={story.id} style={styles.module}>
						<View style={styles.sectionHeader}>
							<Text style={styles.sectionTitle}>{story.sectionTitle}</Text>
							<Text style={styles.sectionSubtitle}>
								{story.sectionSubtitle}
							</Text>
						</View>

						<View style={styles.cardWrap}>
							<Transition.Boundary.Trigger //<----
								id={story.id} // <--- unique id
								onPress={onHandleStoryPress}
							>
								<StoryCard story={story} />
							</Transition.Boundary.Trigger>
						</View>
					</View>
				);
			})}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: "#F5F4EF",
	},
	content: {
		paddingHorizontal: 24,
		gap: 30,
	},
	pageHeader: {
		gap: 8,
		paddingBottom: 6,
	},
	pageTitle: {
		fontSize: 36,
		lineHeight: 40,
		fontWeight: "800",
		color: "#111111",
	},
	pageSubtitle: {
		fontSize: 16,
		lineHeight: 22,
		fontWeight: "500",
		color: "#7C7C80",
	},
	module: {
		gap: 14,
	},
	sectionHeader: {
		gap: 4,
	},
	sectionTitle: {
		fontSize: 24,
		lineHeight: 30,
		fontWeight: "800",
		color: "#111111",
	},
	sectionSubtitle: {
		fontSize: 15,
		lineHeight: 20,
		fontWeight: "500",
		color: "#8A8A8F",
	},
	cardWrap: {
		alignItems: "center",
	},
});

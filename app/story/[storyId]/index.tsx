import { router, useLocalSearchParams } from "expo-router";
import { useRef } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { useAnimatedReaction } from "react-native-reanimated";
import Transition, {
	useScreenAnimation,
	useScreenGesture,
} from "react-native-screen-transitions";
import { scheduleOnRN } from "react-native-worklets";
import { StoryCard } from "@/components/story-card";
import { getStoryById } from "@/lib/story-data";

export default function StoryScreen() {
	const { storyId } = useLocalSearchParams<{ storyId: string }>();
	const story = getStoryById(storyId);

	const anim = useScreenAnimation();
	const ref = useScreenGesture();
	const alreadyCalledDismiss = useRef(false);

	const handleBack = () => {
		if (alreadyCalledDismiss.current) {
			return;
		}

		router.back();
		ref?.current?.enabled(false);
		alreadyCalledDismiss.current = true;
	};

	useAnimatedReaction(
		() => anim.get(),
		({ active }) => {
			if (active.gesture.normY > 0.5 && !active.closing) {
				scheduleOnRN(handleBack);
			}
		},
	);

	return (
		<View style={styles.screen}>
			<Transition.ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}
				bounces={false}
			>
				<StoryCard borderRadius={0} story={story} />
				<View style={{ padding: 24 }}>
					<View style={styles.detailHeader}>
						<Text style={styles.detailTitle}>{story.detailTitle}</Text>
						<Text style={styles.detailSubtitle}>{story.detailSubtitle}</Text>
					</View>

					<Text style={styles.detailBody}>{story.detailBody}</Text>

					<View style={styles.highlightRow}>
						{story.highlights.map((highlight) => (
							<View key={highlight} style={styles.highlightPill}>
								<Text style={styles.highlightText}>{highlight}</Text>
							</View>
						))}
					</View>
				</View>
				<Button
					title="Go to random app"
					onPress={() => {
						router.push("/story/1/app/");
					}}
				/>
			</Transition.ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scroll: {
		flex: 1,
	},
	scrollContent: {
		// padding: 24,
		paddingBottom: 64,
		gap: 20,
	},
	detailHeader: {
		gap: 8,
	},
	detailTitle: {
		fontSize: 30,
		lineHeight: 34,
		fontWeight: "800",
		color: "#111111",
	},
	detailSubtitle: {
		fontSize: 18,
		lineHeight: 24,
		fontWeight: "500",
		color: "#7A7A80",
	},
	detailBody: {
		fontSize: 18,
		lineHeight: 28,
		fontWeight: "500",
		color: "#26272B",
	},
	highlightRow: {
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 10,
	},
	highlightPill: {
		borderRadius: 999,
		backgroundColor: "#F2F2F5",
		paddingHorizontal: 14,
		paddingVertical: 10,
	},
	highlightText: {
		fontSize: 14,
		lineHeight: 18,
		fontWeight: "700",
		color: "#383A40",
	},
});

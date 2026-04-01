import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from "@react-navigation/native";
import { BlurView } from "expo-blur";
import { StatusBar } from "expo-status-bar";
import { Platform, useColorScheme } from "react-native";
import { interpolate, makeMutable } from "react-native-reanimated";
import { BlankStack } from "@/lib/rnst/layouts/blank-stack";

export const StoryId = makeMutable<string | null>(null);

export default function RootLayout() {
	const colorScheme = useColorScheme();

	return (
		<ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
			<BlankStack>
				<BlankStack.Screen name="index" />
				<BlankStack.Screen
					name="story/[storyId]"
					options={{
						navigationMaskEnabled: Platform.OS === "ios",
						gestureEnabled: true,
						gestureDirection: "vertical",
						gestureDrivesProgress: false,
						backdropComponent: BlurView,
						screenStyleInterpolator: ({ bounds, active }) => {
							"worklet";

							const storyId = StoryId.get();
							if (!storyId) {
								return null;
							}

							const zoom = bounds({ id: storyId }).navigation.zoom({
								borderRadius: 48,
								horizontalDragScale: [0.5, 0.5, 1],
								verticalDragScale: [0.5, 0.5, 1],
								horizontalDragTranslation: [0, 0, 1],
								verticalDragTranslation: [0, 0, 1],
								unfocusedElementOpacity: {
									open: [1, 1, 1, 1],
									close: [1, 1, 1, 1],
								},
							});

							return {
								...zoom,
								content: {
									...zoom.content,
									shadowColor: "#000",
									shadowOffset: { width: 0, height: 10 },
									shadowOpacity: 0.25,
									shadowRadius: 30,
									elevation: 30,
								},
								backdrop: {
									props: {
										tint: "dark",
										intensity: interpolate(
											active.progress - active.gesture.normY,
											[0, 1],
											[0, 50],
										),
									},
								},
							};
						},
						transitionSpec: {
							open: {
								stiffness: 1000,
								damping: 1000,
								mass: 4,
								overshootClamping: true,
							},
							close: {
								damping: 50,
								stiffness: 170,
								mass: 1,
								overshootClamping: false,
								energyThreshold: 6e-9,
							},
						},
					}}
				/>
			</BlankStack>
			<StatusBar style="auto" />
		</ThemeProvider>
	);
}

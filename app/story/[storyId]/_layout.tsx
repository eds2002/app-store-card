import { Stack } from "expo-router";

export default function Example() {
	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{
					headerTitle: "",
					headerShown: false,
				}}
			/>
			<Stack.Screen
				name="app"
				options={{
					headerLargeTitleEnabled: true,
					headerTitle: "",
				}}
			/>
		</Stack>
	);
}

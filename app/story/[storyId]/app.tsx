import { router } from "expo-router";
import { Button, View } from "react-native";

export default function Example() {
	return (
		<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
			<Button title="Back" onPress={router.back} />
		</View>
	);
}

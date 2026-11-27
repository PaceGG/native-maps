import { DatabaseProvider } from "@/contexts/DatabaseContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <DatabaseProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="marker/[id]"
          options={{ title: "Детали маркера" }}
        />
      </Stack>
    </DatabaseProvider>
  );
}

import { View, Text, Pressable } from "react-native";
import React from "react";

import { Stack } from "expo-router/stack";
import { Link, useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";

const EventsLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#612424" },
        headerTitleStyle: { fontFamily: "ScienceGothic" },
        headerTintColor: "white",
        // headerShown: false,
      }}>
      <Stack.Screen
        name="index"
        options={{
          title: "Events",
          headerRight: ({ tintColor }) => {
            return (
              <Link href="/events/create" asChild>
                <Pressable>
                  <SymbolView
                    name={{ ios: "plus", android: "add" }}
                    tintColor={tintColor}
                  />
                </Pressable>
              </Link>
            );
          },
        }}
      />
      <Stack.Screen name="create" options={{ title: "Nieuw event" }} />
      <Stack.Screen name="[id]" options={{ title: "Detail" }} />
    </Stack>
  );
};

export default EventsLayout;

// <Stack>
//   <Tabs>
//     // Tab 1: <Stack />
//     // Tab 2: <Drawer />
//   </Tabs>
// </Stack>

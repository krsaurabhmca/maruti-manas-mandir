import { FontAwesome5, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#D32F2F", // Deep Spiritual Red
        tabBarInactiveTintColor: "#9e9e9e", // Soft Gray
        tabBarStyle: {
          backgroundColor: "#fffdf7", // Light cream background
          elevation: 8,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 3,
          shadowOffset: { width: 0, height: -2 },
          borderTopWidth: 1,
          borderTopColor: "#e0d7c2",
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: "600",
        },
      }}
    >
      
      {/* Mala Tab */}
      <Tabs.Screen
        name="mala"
        options={{
          headerShown: false,
          title: "माला",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="dot-circle" size={size} color={color} />
          ),
        }}
      />

      {/* Bhajan Tab */}
      <Tabs.Screen
        name="bhajan"
        options={{
          headerShown: false,
          title: "भजन",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="music-circle-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />

      {/* Home/Mandir Tab */}
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "मंदिर",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="temple-hindu" size={size} color={color} />
          ),
        }}
      />


      {/* Donate Tab */}
      <Tabs.Screen
        name="donate"
        options={{
          headerShown: false,
          title: "दान",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="hand-heart-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
       <Tabs.Screen
        name="map"
        options={{
          headerShown: false,
          title: "पूजा स्थल",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="map-search-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

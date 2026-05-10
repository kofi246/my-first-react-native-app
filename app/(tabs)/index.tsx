import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Image
        source={{
          uri: "https://picsum.photos/200",
        }}
        style={{
          width: 300,
          height: 300,
          borderRadius: 20,
          marginBottom: 20,
        }}
      />

      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Welcome Kofi Rushless 🔥
      </Text>

      <Text
        style={{
          color: "gray",
          marginTop: 10,
          fontSize: 18,
        }}
      >
        My first React Native app
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: "#4c00ffff",
          paddingVertical: 15,
          paddingHorizontal: 40,
          borderRadius: 12,
          marginTop: 30,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Click Me
        </Text>
      </TouchableOpacity>
    </View>
  );
}
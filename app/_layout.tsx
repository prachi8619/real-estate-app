import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";

const data = [
  { id: "1", city: "New York", title: "Modern Apartment", price: "$2,500" },
  { id: "2", city: "Los Angeles", title: "Beachfront Villa", price: "$5,000" },
  { id: "3", city: "Chicago", title: "Downtown Loft", price: "$3,000" },
  { id: "4", city: "Houston", title: "Suburban Home", price: "$2,000" },
  { id: "5", city: "Phoenix", title: "Desert Retreat", price: "$2,800" },
  {
    id: "6",
    city: "Philadelphia",
    title: "Historic Townhouse",
    price: "$3,500",
  },
  { id: "7", city: "San Antonio", title: "Riverside Cottage", price: "$2,200" },
  {
    id: "8",
    city: "San Diego",
    title: "Mountain View Retreat",
    price: "$4,000",
  },
  { id: "9", city: "Dallas", title: "Urban Condo", price: "$2,600" },
  { id: "10", city: "San Jose", title: "Tech Hub Apartment", price: "$3,200" },
];
export default function RootLayout() {
  return (
    <SafeAreaView className="bg-white p-4">
      <View style={{ padding: 16 }}>
        <Text>Edit app/index.tsx to edit this screen.</Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            padding: 10,
            marginTop: 12,
          }}
          placeholder="Search City..."
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={{
            marginTop: 12,
            backgroundColor: "#2563EB",
            padding: 10,
            borderRadius: 4,
            alignItems: "center",
          }}
          onPress={() => alert("Searching!")}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>Search</Text>
        </TouchableOpacity>
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={{
                padding: 16,
                borderBottomWidth: 1,
                borderBottomColor: "#eee",
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {item.title}
              </Text>
              <Text style={{ color: "gray" }}>{item.city}</Text>
              <Text style={{ color: "green", fontWeight: "bold" }}>
                {item.price}
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

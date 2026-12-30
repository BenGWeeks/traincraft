import { useState } from "react";
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { findStations, departureBoard } from "../shared/stations";

function open(url: string) {
  Linking.openURL(url).catch(() =>
    Alert.alert("Couldn’t open your browser", url),
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const options = findStations(query);
  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        <StatusBar style="dark" />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.content}
        >
          <Text style={s.brand}>TrainCraft</Text>
          <Text accessibilityRole="header" style={s.title}>
            Live departures
          </Text>
          <Text style={s.copy}>
            Choose a station to open its live board on National Rail.
          </Text>
          <TextInput
            style={s.input}
            accessibilityLabel="Station name or code"
            placeholder="Try Cambridge or CBG"
            placeholderTextColor="#4e6679"
            autoCorrect={false}
            value={query}
            onChangeText={setQuery}
          />
          <View accessibilityLiveRegion="polite">
            {query.trim() && !options.length ? (
              <Text style={s.copy}>
                No matching stations. Try another name or three-letter code.
              </Text>
            ) : null}
            {options.map((station) => (
              <Pressable
                key={station.code}
                onPress={() => open(departureBoard(station.code))}
                accessibilityRole="link"
                style={s.row}
              >
                <Text style={s.name}>{station.name}</Text>
                <Text style={s.code}>{station.code} ↗</Text>
              </Pressable>
            ))}
          </View>
          <Text style={s.copy}>
            Ticket sales are planned. At launch, payments will be Bitcoin only,
            over Lightning.
          </Text>
          <Pressable
            accessibilityRole="link"
            onPress={() => open("https://github.com/BenGWeeks/traincraft")}
          >
            <Text style={s.code}>Contribute on GitHub ↗</Text>
          </Pressable>
          <Pressable
            accessibilityRole="link"
            onPress={() =>
              open(
                "https://github.com/BenGWeeks/traincraft/blob/main/docs/data.md",
              )
            }
          >
            <Text style={s.copy}>
              Station data © davwheat, Trainline EU and contributors · ODbL 1.0
              · Sources ↗
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#edf7ff" },
  content: { padding: 24, gap: 18 },
  brand: { fontSize: 24, fontWeight: "800", color: "#1049be" },
  title: { fontSize: 36, fontWeight: "700", color: "#102947", marginTop: 28 },
  copy: { fontSize: 16, lineHeight: 24, color: "#34516a" },
  input: {
    borderRadius: 16,
    fontSize: 18,
    padding: 18,
    backgroundColor: "#fff",
    borderColor: "#7595b4",
    borderWidth: 1,
    color: "#102947",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#caddea",
  },
  name: { flex: 1, color: "#102947", fontSize: 18 },
  code: { fontSize: 16, color: "#1049be", fontWeight: "700" },
});

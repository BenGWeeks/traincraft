import { useState } from "react";
import { Alert, Linking, Pressable, Text, TextInput, View } from "react-native";
import { findStations, departureBoard } from "../shared/stations";
import {
  sampleBoard,
  readBoard,
  sampleHours,
  sampleDates,
  stations,
} from "../shared/sample-board";
import { codes, dateLabel, times, type Search } from "../shared/journeys";
import { s, pick } from "./controls";

export function Departures({ q }: { q: Search }) {
  const [from, setFrom] = useState(q.from);
  const [date, setDate] = useState(q.date);
  const [hour, setHour] = useState(q.hour);
  const board = sampleBoard(from, date, hour);
  const { services } = readBoard(board, Date.parse(board.generatedAt));
  return (
    <>
      {pick("Station", from, codes, setFrom, (c) => stations[c])}
      <View style={s.line}>
        {pick("Date", date, sampleDates, setDate, dateLabel)}
        {pick("Time · GMT", hour, sampleHours, setHour, (h) => times(h * 60))}
      </View>
      <Text style={s.copy}>
        Separate fictional services for testing. Check National Rail before
        travelling.
      </Text>
      {!services.length && (
        <Text style={s.text}>No departures this hour. Try a later time.</Text>
      )}
      {services.map((t) => (
        <View key={t.serviceID} style={s.subtle}>
          <View style={s.line}>
            <Text style={[s.text, { flex: 1 }]}>
              {t.std} {t.destination[0]!.locationName}
            </Text>
            <Text
              style={[
                s.text,
                {
                  color: t.isCancelled
                    ? "#be123c"
                    : t.delayReason
                      ? "#92400e"
                      : t.status === "On time"
                        ? "#166534"
                        : "#475569",
                },
              ]}
            >
              {t.delayReason ? "Due " : ""}
              {t.status}
            </Text>
          </View>
          <Text style={s.copy}>
            {t.operator} ·{" "}
            {t.platform ? "Platform " + t.platform : "No platform announced"}
          </Text>
          {(t.delayReason || t.cancelReason) && (
            <Text style={s.copy}>{t.delayReason || t.cancelReason}</Text>
          )}
        </View>
      ))}
    </>
  );
}

function open(url: string) {
  Linking.openURL(url).catch(() =>
    Alert.alert("Couldn’t open your browser", url),
  );
}

export function NationalRail() {
  const [query, setQuery] = useState("");
  const options = findStations(query);
  return (
    <>
      <Text style={s.copy}>
        Choose a station to open its live board on National Rail.
      </Text>
      <TextInput
        style={[s.field, s.text]}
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
            style={[s.line, { minHeight: 48 }]}
          >
            <Text style={[s.text, { flex: 1 }]}>{station.name}</Text>
            <Text style={s.link}>{station.code} ↗</Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        accessibilityRole="link"
        onPress={() => open("https://github.com/BenGWeeks/traincraft")}
      >
        <Text style={s.link}>Contribute on GitHub ↗</Text>
      </Pressable>
      <Pressable
        accessibilityRole="link"
        onPress={() =>
          open("https://github.com/BenGWeeks/traincraft/blob/main/docs/data.md")
        }
      >
        <Text style={s.copy}>
          Station data © davwheat, Trainline EU and contributors · ODbL 1.0 ·
          Sources ↗
        </Text>
      </Pressable>
    </>
  );
}

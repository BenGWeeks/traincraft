import mark from "./assets/icon.png";
import hills from "./assets/hills.png";
import { useEffect, useRef, useState } from "react";
import {
  BackHandler,
  useWindowDimensions,
  Image,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { stations, sampleDates, type Station } from "../shared/sample-board";
import {
  codes,
  hours,
  seats,
  defaultSearch,
  initialChoice,
  plan,
  cash,
  times,
  dateLabel,
  passengers,
  cost,
  detail,
  fares,
  type Search,
  type Train,
} from "../shared/journeys";
import { s, navy, lime, Action, ChoiceRow, pick } from "./controls";
import { Departures, NationalRail } from "./Departures";

const titles = {
  Plan: "Plan a journey",
  Boards: "Sample departures",
  "National Rail": "Live departures",
  Fares: "Choose your trains",
  Review: "Review your trip",
};
type Step = keyof typeof titles;
const stationName = (c: Station) => stations[c] + " (" + c + ")";
const timeName = (h: number) => times(h * 60);
function segment<T extends string>(
  options: readonly T[],
  current: T,
  onSelect: (value: T) => void,
) {
  return (
    <View
      style={{
        flexDirection: "row",
        padding: 4,
        gap: 2,
        borderRadius: 16,
        backgroundColor: "#e4edf6",
      }}
    >
      {options.map((t) => (
        <Pressable
          key={t}
          accessibilityRole="tab"
          accessibilityState={{ selected: t === current }}
          style={{
            flexGrow: 1,
            justifyContent: "center",
            paddingHorizontal: 7,
            minHeight: 44,
            borderRadius: 12,
            backgroundColor: t === current ? navy : "transparent",
          }}
          onPress={() => onSelect(t)}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              textAlign: "center",
              color: t === current ? lime : navy,
            }}
          >
            {t}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
export default function App() {
  const { width } = useWindowDimensions();
  const [step, setStep] = useState<Step>("Plan");
  const [q, setQuery] = useState(defaultSearch);
  const [c, setChoice] = useState(initialChoice);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const { outward, returns, error, legs, total, totalFor, sats } = plan(q, c);
  function update(change: Partial<Search>) {
    setQuery({ ...q, ...change });
    setChoice(initialChoice);
  }
  function go(next: Step) {
    setStep(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  }
  const back = step === "Review" ? "Fares" : "Plan";
  const results = step === "Fares" || step === "Review";
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (step === "Plan") return false;
      go(back);
      return true;
    });
    return () => sub.remove();
  }, [step, back]);
  function list(title: string, options: Train[], key: "out" | "back") {
    const first = options[0];
    if (!first) return null;
    return (
      <>
        <Text style={s.text}>
          {title} · {first.from} → {first.to} · {dateLabel(first.date)}
        </Text>
        {options.map((t, i) => (
          <ChoiceRow
            key={t.depart}
            selected={c[key] === i}
            onPress={() =>
              setChoice(
                key === "out" ? { ...c, out: i, back: 0 } : { ...c, back: i },
              )
            }
          >
            <View style={s.line}>
              <Text style={[s.bold, { flex: 1 }]}>
                {t.depart} – {t.arrive}
              </Text>
              <Text style={s.text}>{cash(cost(t, q, c.fare))}</Text>
            </View>
            <Text style={s.copy}>{detail(t)}</Text>
          </ChoiceRow>
        ))}
      </>
    );
  }
  const warning = error ? (
    <Text accessibilityRole="alert" style={s.error}>
      {error}
    </Text>
  ) : null;
  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        <StatusBar style="dark" />
        <ScrollView
          ref={scroll}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.body}
        >
          <View style={s.header}>
            <View style={s.line}>
              <Image source={mark} style={{ width: 36, height: 36 }} />
              <Text style={s.brand}>TrainCraft</Text>
              <Text style={s.badge}>DEMO</Text>
            </View>
            {results ? (
              <Pressable accessibilityRole="button" onPress={() => go(back)}>
                <Text style={s.link}>
                  ← {step === "Review" ? "Change trains" : "Edit search"}
                </Text>
              </Pressable>
            ) : (
              segment(["Plan", "Boards", "National Rail"] as const, step, go)
            )}
            <Text
              style={s.title}
              accessibilityRole="header"
              accessibilityLiveRegion="polite"
            >
              {titles[step]}
            </Text>
          </View>
          {step === "Plan" && (
            <Image
              source={hills}
              style={{
                width: "100%",
                height: (Math.min(width, 620) * 375) / 1000,
                marginTop: -12,
                marginBottom: -46,
              }}
            />
          )}
          <View style={s.card}>
            {step === "National Rail" ? (
              <NationalRail />
            ) : step === "Boards" ? (
              <Departures q={q} />
            ) : (
              <>
                <Text style={s.copy}>
                  Fictional times and fares · 1–7 Jan 2027{"\n"}No real payments
                  or tickets.
                </Text>
                {step === "Plan" ? (
                  <>
                    {segment(
                      ["Single", "Return"] as const,
                      q.returning ? "Return" : "Single",
                      (t) => update({ returning: t === "Return" }),
                    )}
                    <View style={s.line}>
                      <View style={{ flex: 1, gap: 8 }}>
                        {pick(
                          "From",
                          q.from,
                          codes,
                          (from) => update({ from }),
                          stationName,
                        )}
                        {pick(
                          "To",
                          q.to,
                          codes,
                          (to) => update({ to }),
                          stationName,
                        )}
                      </View>
                      <Pressable
                        accessibilityLabel="Swap stations"
                        accessibilityRole="button"
                        style={[
                          s.subtle,
                          { minWidth: 48, alignItems: "center" },
                        ]}
                        onPress={() => update({ from: q.to, to: q.from })}
                      >
                        <Text style={s.bold}>⇅</Text>
                      </Pressable>
                    </View>
                    <View style={s.line}>
                      {pick(
                        "Outward date",
                        q.date,
                        sampleDates,
                        (date) => update({ date }),
                        dateLabel,
                      )}
                      {pick(
                        "Depart after",
                        q.hour,
                        hours,
                        (hour) => update({ hour }),
                        timeName,
                      )}
                    </View>
                    {q.returning && (
                      <View style={s.line}>
                        {pick(
                          "Return date",
                          q.backDate,
                          sampleDates,
                          (backDate) => update({ backDate }),
                          dateLabel,
                        )}
                        {pick(
                          "Return after",
                          q.backHour,
                          hours,
                          (backHour) => update({ backHour }),
                          timeName,
                        )}
                      </View>
                    )}
                    <View style={s.line}>
                      {pick("Adults", q.party, [1, 2, 3, 4], (party) =>
                        update({ party }),
                      )}
                      {pick(
                        "Children · half fare",
                        q.children,
                        [0, 1, 2, 3, 4],
                        (children) => update({ children }),
                      )}
                    </View>
                    {(["direct", "railcard"] as const).map((key) => {
                      const label =
                        key === "direct"
                          ? "Direct trains only"
                          : "Demo Railcard · ⅓ off one adult";
                      return (
                        <View key={key} style={s.line}>
                          <Text style={[s.text, { flex: 1 }]}>{label}</Text>
                          <Switch
                            accessibilityLabel={label}
                            trackColor={{ true: "#558414" }}
                            value={q[key]}
                            onValueChange={(value) => update({ [key]: value })}
                          />
                        </View>
                      );
                    })}
                    {warning}
                    <Action
                      title="Find trains  →"
                      disabled={!!error}
                      onPress={() => go("Fares")}
                    />
                  </>
                ) : (
                  <>
                    <Text style={s.bold}>
                      {stations[q.from]} {q.returning ? "↔" : "→"}{" "}
                      {stations[q.to]}
                    </Text>
                    <Text style={s.copy}>{passengers(q)} · Standard class</Text>
                    {step === "Fares" ? (
                      <>
                        {list("Outward", outward, "out")}
                        {list("Return", returns, "back")}
                        {warning}
                        {error ? (
                          <Action
                            title="Edit return time"
                            onPress={() => go("Plan")}
                          />
                        ) : (
                          <>
                            <Text style={s.bold}>
                              Ticket flexibility · whole trip
                            </Text>
                            {fares.map((f, i) => (
                              <ChoiceRow
                                key={f.name}
                                selected={c.fare === i}
                                onPress={() => setChoice({ ...c, fare: i })}
                              >
                                <Text style={s.text}>
                                  {f.name} · {cash(totalFor(i))}
                                </Text>
                                <Text style={s.copy}>{f.note}</Text>
                              </ChoiceRow>
                            ))}
                            {pick(
                              "Seat preference · no reservation",
                              c.seat,
                              [0, 1, 2],
                              (seat) => setChoice({ ...c, seat }),
                              (i) => seats[i]!,
                            )}
                            <Action
                              title={"Review trip · " + cash(total)}
                              onPress={() => go("Review")}
                            />
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        {legs.map((t, i) => (
                          <View key={t.from} style={s.subtle}>
                            <Text style={s.label}>
                              {i ? "Return" : "Outward"} · {dateLabel(t.date)}
                            </Text>
                            <Text style={s.text}>
                              {t.depart} {stations[t.from]} → {t.arrive}{" "}
                              {stations[t.to]}
                            </Text>
                            <Text style={s.copy}>{detail(t)}</Text>
                            <Text style={s.bold}>
                              {cash(cost(t, q, c.fare))}
                            </Text>
                          </View>
                        ))}
                        <Text style={s.text}>
                          {fares[c.fare]!.name} · {fares[c.fare]!.note}
                        </Text>
                        <Text style={s.copy}>
                          Seat preference · {seats[c.seat]}. No reservation.
                        </Text>
                        <View style={s.subtle}>
                          <Text style={s.title}>{cash(total)} total</Text>
                          <Text style={s.text}>
                            Bitcoin Lightning · {sats} sats
                          </Text>
                          <Text style={s.copy}>
                            Fictional rate of 1,000 sats per pound. No booking
                            fees.
                          </Text>
                        </View>
                        <Text style={s.text}>
                          Demo ends here. Payments are disabled and no ticket
                          has been booked.
                        </Text>
                        <Action
                          title="Start again"
                          onPress={() => {
                            setQuery(defaultSearch);
                            setChoice(initialChoice);
                            go("Plan");
                          }}
                        />
                      </>
                    )}
                  </>
                )}
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

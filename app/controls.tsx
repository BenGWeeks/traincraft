import { useState, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const navy = "#0f172a",
  lime = "#9dff0a";
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#e8f4ff" },
  body: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    paddingBottom: 28,
    gap: 14,
  },
  header: { paddingHorizontal: 18, gap: 12, paddingTop: 12 },
  line: { flexDirection: "row", alignItems: "center", gap: 10 },
  brand: {
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: -1,
    color: navy,
    flex: 1,
  },
  badge: {
    color: lime,
    backgroundColor: navy,
    borderRadius: 16,
    fontWeight: "800",
    paddingVertical: 6,
    paddingHorizontal: 12,
    fontSize: 12,
  },
  title: { fontSize: 32, letterSpacing: -1.2, fontWeight: "800", color: navy },
  card: {
    backgroundColor: "white",
    borderRadius: 22,
    padding: 16,
    marginHorizontal: 14,
    gap: 14,
  },
  copy: { color: "#475569", fontSize: 15, lineHeight: 21 },
  label: { fontSize: 13, color: "#52627a", fontWeight: "600" },
  text: { color: navy, fontSize: 16, fontWeight: "600" },
  bold: { fontWeight: "800", color: navy, fontSize: 19 },
  link: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1554ac",
    paddingVertical: 10,
  },
  field: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#b4c2d3",
    gap: 3,
    minHeight: 50,
  },
  selected: { backgroundColor: "#f3ffe1", borderColor: "#54820e" },
  action: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: lime,
    padding: 12,
  },
  subtle: { borderRadius: 14, backgroundColor: "#f1f5f9", padding: 14, gap: 6 },
  error: { color: "#9f1239", fontWeight: "600", fontSize: 15 },
  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "80%",
    padding: 20,
    gap: 10,
  },
});
export function Action({
  title,
  onPress,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      accessibilityState={{ disabled }}
      onPress={onPress}
      style={({ pressed }) => [
        s.action,
        { opacity: disabled ? 0.45 : pressed ? 0.7 : 1 },
      ]}
    >
      <Text style={[s.text, { fontWeight: "800" }]}>{title}</Text>
    </Pressable>
  );
}
export function ChoiceRow({
  selected,
  onPress,
  children,
}: {
  selected: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[s.field, selected && s.selected]}
    >
      {children}
    </Pressable>
  );
}
export function pick<T extends string | number>(
  label: string,
  value: T,
  options: readonly T[],
  change: (v: T) => void,
  format: (v: T) => string = String,
) {
  return (
    <Picker
      label={label}
      value={format(value)}
      options={options.map(format)}
      change={(i) => change(options[i]!)}
    />
  );
}
function Picker({
  label,
  value,
  options,
  change,
}: {
  label: string;
  value: string;
  options: string[];
  change: (i: number) => void;
}) {
  const [shown, setShown] = useState(false);
  const close = () => setShown(false);
  return (
    <View style={{ flexGrow: 1, flexBasis: 0 }}>
      <Pressable
        style={s.field}
        accessibilityLabel={label + ", " + value}
        accessibilityRole="button"
        onPress={() => setShown(true)}
      >
        <Text style={s.label}>{label}</Text>
        <View style={s.line}>
          <Text style={[s.text, { flex: 1 }]}>{value}</Text>
          <Text style={s.label}>▼</Text>
        </View>
      </Pressable>
      <Modal
        visible={shown}
        transparent
        animationType="slide"
        onRequestClose={close}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            backgroundColor: "#0f172a88",
          }}
        >
          <Pressable style={{ flex: 1 }} onPress={close} accessible={false} />
          <SafeAreaView edges={["bottom"]} style={s.sheet}>
            <View style={s.line}>
              <Text accessibilityRole="header" style={[s.bold, { flex: 1 }]}>
                {label}
              </Text>
              <Pressable accessibilityRole="button" onPress={close}>
                <Text style={s.link}>Cancel</Text>
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{ gap: 8, paddingBottom: 18 }}>
              {options.map((name, i) => (
                <ChoiceRow
                  key={name}
                  selected={name === value}
                  onPress={() => {
                    change(i);
                    close();
                  }}
                >
                  <Text style={s.text}>{name}</Text>
                </ChoiceRow>
              ))}
            </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
}

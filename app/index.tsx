import { Text, View, StyleSheet, Pressable, Switch } from "react-native";
import { useState, ReactNode } from "react";

export default function Index() {
  // 1- Counter (number)
  const [count, setCount] = useState(0);

  // Toggle (boolean)
  const [dark, setDark] = useState(false);

  // Color for dark and light mode
  const bg = dark ? "#0F172A" : "#F8FAFC";
  const card = dark ? "#1E293B" : "#FFFFFF";
  const border = dark ? "#334155" : "#E2E8F0";
  const text = dark ? "#F1F5F9" : "#0F172A";
  const title = dark ? "#f59E0B" : "#003856";
  const muted = dark ? "#94A3B8" : "#64748B";
  const inputBg = dark ? "#0F172A" : "#F1F5F9";

  return (
    <View style={[styles.safe, { backgroundColor: bg }]}>
      <View style={styles.container}>
        {/* Counter  */}
        <View
          style={[
            styles.section,
            { backgroundColor: card, borderColor: border },
          ]}
        >
          <Text style={[styles.title, { color: title }]}>
            {" "}
            1. Counter (number){" "}
          </Text>
          <Text style={[styles.bigValue, { color: text }]}>{count}</Text>
          <View style={styles.row}>
            <Pressable style={styles.btn} onPress={() => setCount(count - 1)}>
              <Text style={styles.btnText}> - </Text>
            </Pressable>
            <Pressable style={styles.btnMuted} onPress={() => setCount(0)}>
              <Text style={styles.btnText}>Reset</Text>
            </Pressable>
            <Pressable
              style={styles.btnAmber}
              onPress={() => setCount(count + 1)}
            >
              <Text style={styles.btnTextDark}>+1</Text>
            </Pressable>
          </View>
        </View>

        {/* Dark/Light Mode Switch(toggle) */}
        <View
          style={[
            styles.section,
            { backgroundColor: card, borderColor: border },
          ]}
        >
          <Text style={[styles.title, { color: title }]}>
            2. Darkmode (boolean)
          </Text>

          <View style={styles.toggleRow}>
            <Text style={[styles.toggleLabel, { color: text }]}>
              {" "}
              Dark Mode: {dark ? "ON" : "OFF"}
            </Text>
            <Switch
              value={dark}
              onValueChange={setDark}
              trackColor={{ false: "#CBD5E1", true: "#F59E0B" }}
            />
          </View>
          <Text style={[styles.help, { color: muted }]}>
            One Boolean rethemes the entire screen - try it!
          </Text>
        </View>

        {/* 3. Functional Update */}
        <View
          style={[
            styles.section,
            { backgroundColor: card, borderColor: border },
          ]}
        >
          <Text style={[styles.title, { color: title }]}>
            3. Functional Update
          </Text>
          <Text style={[styles.help, { color: muted }]}>
            Both Buttons try to add 3. Only the functional one actually does -
            the sate one reads the same `Count` three times in a row
          </Text>
          <View style={styles.row}>
            <Pressable
              style={styles.btn}
              onPress={() => {
                setCount(count + 1);
                setCount(count + 1);
                setCount(count + 1); // All three see the same count (0)
              }}
            >
              <Text style={styles.btnText}>+3 (State)</Text>
            </Pressable>
            <Pressable
              style={styles.btnAmber}
              onPress={() => {
                setCount((c) => c + 1)
                setCount((c) => c + 1)
                setCount((c)=> c+ 1)
              }}
            >
              <Text style={styles.btnTextDark}>+3 (functional)</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: { padding: 16, paddingBottom: 32 },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 12,
  },
  bigValue: {
    fontSize: 48,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  btn: {
    flex: 1,
    backgroundColor: "#003865",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 24,
  },
  btnMuted: {
    flex: 1,
    backgroundColor: "#94A3B8",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  btnAmber: {
    flex: 1,
    backgroundColor: "#F59E0B",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  btnTextDark: {
    color: "#0F172A",
    fontWeight: "700",
    marginTop: 8,
  },
  toggleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toggleLabel: { fontSize: 14 },
  help: {
    fontSize: 12,
    fontStyle: "italic",
    marginTop: 4,
    lineHeight: 18,
    marginBottom: 8
  },
});

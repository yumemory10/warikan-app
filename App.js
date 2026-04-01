import React, { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

const ROUNDING_OPTIONS = [
  { label: "1円", value: 1 },
  { label: "10円", value: 10 },
  { label: "100円", value: 100 }
];

export default function App() {
  const [totalAmount, setTotalAmount] = useState("");
  const [peopleCount, setPeopleCount] = useState("");
  const [roundingUnit, setRoundingUnit] = useState(1);
  const [result, setResult] = useState("0円");
  const [message, setMessage] = useState("");

  // ボタンを押したときに、ここで1人あたりの金額を計算します。
  const calculateSplit = () => {
    const total = Number(totalAmount);
    const people = Number(peopleCount);

    setMessage("");

    if (total <= 0 || people <= 0) {
      setResult("0円");
      setMessage("合計金額と人数は1以上の数字を入力してください。");
      return;
    }

    const perPerson = Math.ceil(total / people / roundingUnit) * roundingUnit;
    setResult(formatYen(perPerson));
  };

  // 現在どの単位が選ばれているか分かりやすくするための表示です。
  const selectedUnitLabel = useMemo(() => {
    const current = ROUNDING_OPTIONS.find((option) => option.value === roundingUnit);
    return current ? current.label : "1円";
  }, [roundingUnit]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f4f7fb" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <Text style={styles.title}>割り勘計算アプリ</Text>
            <Text style={styles.description}>
              合計金額と人数を入れると、1人あたりの支払額を計算できます。
            </Text>

            <View style={styles.field}>
              <Text style={styles.label}>合計金額（円）</Text>
              <TextInput
                value={totalAmount}
                onChangeText={setTotalAmount}
                placeholder="例: 5000"
                keyboardType="number-pad"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>人数</Text>
              <TextInput
                value={peopleCount}
                onChangeText={setPeopleCount}
                placeholder="例: 3"
                keyboardType="number-pad"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>割り勘の単位</Text>
              <Text style={styles.hint}>今は {selectedUnitLabel} 単位で計算します</Text>

              <View style={styles.optionRow}>
                {ROUNDING_OPTIONS.map((option) => {
                  const isSelected = roundingUnit === option.value;

                  return (
                    <Pressable
                      key={option.value}
                      onPress={() => setRoundingUnit(option.value)}
                      style={[styles.optionButton, isSelected && styles.optionButtonSelected]}
                    >
                      <Text
                        style={[styles.optionText, isSelected && styles.optionTextSelected]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <Pressable onPress={calculateSplit} style={styles.calculateButton}>
              <Text style={styles.calculateButtonText}>計算する</Text>
            </Pressable>

            {message ? <Text style={styles.message}>{message}</Text> : null}

            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>1人あたりの金額</Text>
              <Text style={styles.resultValue}>{result}</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// 金額を 1,000円 のように見やすく表示するための関数です。
function formatYen(amount) {
  return `${amount.toLocaleString("ja-JP")}円`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f7fb"
  },
  flex: {
    flex: 1
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f4f7fb"
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#0f172a",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#1f2937"
  },
  description: {
    marginTop: 10,
    marginBottom: 24,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    color: "#4b5563"
  },
  field: {
    marginBottom: 18
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "700",
    color: "#1f2937"
  },
  hint: {
    marginBottom: 10,
    fontSize: 13,
    color: "#64748b"
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#ffffff"
  },
  optionRow: {
    flexDirection: "row",
    gap: 10
  },
  optionButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    backgroundColor: "#f8fafc"
  },
  optionButtonSelected: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb"
  },
  optionText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1f2937"
  },
  optionTextSelected: {
    color: "#ffffff"
  },
  calculateButton: {
    marginTop: 4,
    borderRadius: 12,
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    alignItems: "center"
  },
  calculateButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff"
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    color: "#dc2626",
    textAlign: "center"
  },
  resultBox: {
    marginTop: 22,
    borderRadius: 16,
    backgroundColor: "#eff6ff",
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center"
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1d4ed8"
  },
  resultValue: {
    marginTop: 8,
    fontSize: 32,
    fontWeight: "800",
    color: "#1f2937"
  }
});

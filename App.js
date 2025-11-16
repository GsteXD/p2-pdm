import { View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import { useState } from "react";

export default function App() {

  const years = ["2020", "2021", "2022", "2023", "2024", "2025"];

  const [selectedYear, setSelectedYear] = useState(null);

  return (
    <View style={styles.container}>

      {/* FOTOS DO DIA */}
      <Text style={styles.sectionTitle}>FOTOS DO DIA</Text>

      {/* CAMPO DE BUSCA */}
      <TextInput
        placeholder="Digite o que deseja buscar (ex: moon, earth...)"
        style={styles.input}
      />

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Buscar</Text>
      </Pressable>

      {/* BOTÕES DOS ANOS */}
      <View style={styles.yearRow}>
        {years.map((year) => {
          const isSelected = selectedYear === year;

          return(
            <Pressable 
              key={year} 
              style={[
                styles.yearButton,
                isSelected && styles.yearButtonSelected
              ]}
              onPress={() => setSelectedYear(selectedYear === year ? null : year)}
            >
              <Text style={isSelected ? styles.yearTextSelected : styles.yearText}>
                {year}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
    alignItems: "center"
  },

  sectionTitle: {
    fontSize: 40,
    fontWeight: "bold"
  },

  input: {
    marginTop: 10,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    width: "100%"
  },

  button: {
    marginTop: 10,
    padding: 12,
    backgroundColor: "#0a84ff",
    borderRadius: 8,
    width: "100%",
    alignItems: "center"
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  },

  yearRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    margin: 10
  },

  yearButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 8
  },

  yearButtonSelected: {
    backgroundColor: "#0a84ff",
    borderColor: "#0a84ff",
  },

  yearText: {
    color: "#000"
  },

  yearTextSelected: {
    color: "#fff",
    fontWeight: "bold"
  }
});

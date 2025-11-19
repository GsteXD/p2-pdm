import { View, Text, StyleSheet, TextInput, Pressable, FlatList, Image, Linking } from "react-native";
import { useState } from "react";
import AntIcon from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {

  const years = ["2020", "2021", "2022", "2023", "2024", "2025"];

  const [selectedYear, setSelectedYear] = useState(null);
  const [fotos, setFotos] = useState([]);
  const [carregarFotoDoDia, setCarregarFotoDoDia] = useState(false);
  const [busca, setBusca] = useState("");
  const [resultados, setResultados] = useState([]);

  // Inicializa a função fotoDoDia
  if (!carregarFotoDoDia) {
    setCarregarFotoDoDia(true);
    fotoDoDia();
  }

  async function fotoDoDia() {
    try {
      const cached = await AsyncStorage.getItem("fotos");
      let historico = [];

      if (cached && cached != "[]") {
        const parsed = JSON.parse(cached);

        // Se não for array, transforma em array
        historico = Array.isArray(parsed) ? parsed : [parsed];
      }

      // Procura por fotos novas na API
      console.log("Carregando fotos da API");

      const response = await fetch("http://localhost:8080/nasa/apod");
      const data = await response.json();
      console.log(data);

      // Verifica se a foto já existe no histórico
      const jaExiste = historico.filter(item => item.date === data.date);

      if (jaExiste.length === 0) {
        historico = [data, ...historico];
        await AsyncStorage.setItem("fotos", JSON.stringify(historico));
        console.log("Nova foto no histórico:", historico);
      }
      setFotos(historico);

    } catch (err) {
      console.log("Ocorreu um erro ao carregar a foto do dia:", err);
    }
  }
  
  async function buscarFotos() {
    if (busca === "" || !selectedYear) {
      alert("Selecione um ano e digite o que deseja buscar.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/nasa/search?query=${busca}&year=${selectedYear}`);

      const data = await response.json();
      setResultados(data.photos);

    } catch (err) {
      console.log("Ocorreu um erro ao tentar buscar fotos:", err);
    }
  }

  return (
    <View style={styles.container}>

      {/* FOTOS DO DIA */}
      <Text style={styles.sectionTitle}>FOTOS DO DIA</Text>

      <FlatList
        data={fotos}
        keyExtractor={(item) => item.date}
        contentContainerStyle={styles.row}
        style={styles.flatlist} // Para ajustar o espaçamento entre o flatlist e o campo de busca
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.url }} style={styles.img}/>
            <Text>{item.title}</Text>
            <Text>{item.date}</Text>
          </View>
        )}
      />
      
      {/* CAMPO DE BUSCA */}
      <TextInput
        placeholder="Digite o que deseja buscar (ex: moon, earth...)"
        style={styles.input}
        value={busca}
        onChangeText={setBusca}
      />

      <Pressable style={styles.button} onPress={buscarFotos}>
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

      {/* RESULTADO DAS IMAGENS */}
      <FlatList
        data={resultados}
        keyExtractor={(item) => item.url}
        style={styles.flatlist}
        contentContainerStyle={styles.row}
        ListEmptyComponent={() => <Text style={{ paddingTop: 50 }}>Nenhuma imagem encontrada.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.url }} style={styles.img}/>
            <Text>{item.title}</Text>
          </View>
        )}
      />

      {/* RODAPÉ */}
      <View style={styles.footer}>
        <AntIcon name="user" size={24}/>
        <Text style={styles.footerText}>Gustavo Seiji Tsuru Endo</Text>
        {/* Alinhamento em linha */}
        <View style={{ flexDirection: "row" }}>
          <Pressable onPress={() => Linking.openURL("https://www.linkedin.com/in/gustavo-seiji-tsuru-endo-a55b60204")} style={{ marginRight: 5 }}>
            <AntIcon name="linkedin" size={28}/>
          </Pressable>
          <Pressable onPress={() => Linking.openURL("https://www.instagram.com/gst3_")}>
            <AntIcon name="instagram" size={28}/>
          </Pressable>
        </View>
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
  },

  row: {
    justifyContent: "center",
    flexDirection: "row",
    flexWrap: "wrap"
  },

  card: {
    width: 200,
    marginBottom: 15,
    marginRight: 10
  },

  img: {
    width: 200,
    height: 150,
    borderRadius: 10
  },

  flatlist: {
    maxHeight: 300,
    padding: 20
  },

  footer: {
    borderColor: '#DDD',
    borderWidth: 1,
    width: '100%',
    alignItems: 'center',
    padding: 12,
    marginTop: 8,
    borderRadius: 4
  },

  footerText: {
    padding: 5
  }
});

import React from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";

const itens = [
  {
    id: "1",
    titulo: "Mochila vermelha Adidas",
    local: "Quadra de esportes · ADM",
    status: "PERDIDO",
    imagem: "https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f392.png",
   
  },
  {
    id: "2",
    titulo: "Chaveiro com chave",
    local: "Biblioteca · encontrado",
    status: "ENCONTRADO",
    imagem: "https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f511.png",
    
  },
  {
    id: "3",
    titulo: "Fone de ouvido JBL",
    local: "Sala 12 · Meca",
    status: "PERDIDO",
    imagem: "https://images.emojiterra.com/google/noto-emoji/unicode-16.0/color/1024px/1f3a7.png",
    
  },
];

export default function AchadosPerdidos() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imagem }} style={styles.imagem} />

      <View style={{ flex: 1 }}>
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.local}>{item.local}</Text>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <View
          style={[
            styles.status,
            item.status === "PERDIDO" 
            ? styles.perdido 
            : styles.encontrado,
          ]}
        >
          <Text
            style={{
              color: item.status === "PERDIDO" 
              ? "#D9534F" 
              : "#2E8B57",
              fontSize: 12,
              fontWeight: "bold",
            }}
          >
            {item.status}
          </Text>
        </View>

        <Text style={styles.data}>{item.data}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.tituloPagina}>
        Achados & <Text style={{ color: "#d46c10" }}>Perdidos</Text>
      </Text>

      <Text style={styles.subtitulo}>
        SENAI - Ricardo Lerner · 3 itens ativos
      </Text>

      <Text style={styles.semana}>ESTA SEMANA</Text>

      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={true}
      />
    </View>

    

  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EFEA",
    padding: 20,
  },
  tituloPagina: {
    fontSize: 26,
    fontWeight: "bold",
  },
  subtitulo: {
    color: "#363636",
    marginVertical: 5,
  },
  semana: {
    fontSize: 12,
    letterSpacing: 2,
    color: "#A08F85",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  imagem: {
    width: 30,
    height: 30,
    marginRight: 15,
  },
  titulo: {
    fontSize: 16,
    fontWeight: "bold",
  },
  local: {
    color: "#534f4f",
    fontSize: 13,
  },
  status: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginBottom: 5,
  },
  perdido: {
    backgroundColor: "#FDECEC",
  },
  encontrado: {
    backgroundColor: "#E6F4EA",
  },
  data: {
    fontSize: 12,
    color: "#999",
  },
});

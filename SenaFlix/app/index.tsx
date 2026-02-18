import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
 
const filmesEmAlta = [
  {
    id: 1,
    title: "Ela Dança, Eu Danço",
    image: "https://m.media-amazon.com/images/M/MV5BYjFmOTU4MjgtNzFkNy00NDZlLThkMDUtNTExNTk1ZjhhZjNhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 2,
    title: "Esposa de Mentirinha",
    image: "https://m.media-amazon.com/images/M/MV5BZjhmZTY5NGQtNDMwNS00OWY3LWJiODItZDMzYjBiNDA5ODNkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    id: 3,
    title: "Descendentes 2",
    image: "https://br.web.img3.acsta.net/pictures/17/01/17/09/25/305456.jpg"
  },
  {
    id: 4,
    title: "Velozes e Furiosos 4",
    image: "https://play-lh.googleusercontent.com/ZzBUTd0663oba-z8BchQ-_CnjynrQAgajws3Es5jneey0Fl6N377UNazYOSoKAEyAuc"
  }
]
 
const series = [
  {
    id: 1,
    title: "Armadilha do Amor",
    image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQwQCD_blCpsN3W5grxFybfNf9RjhYyAKXhW8pKeqKWDC099Oe8"
  },
  {
    id: 2,
    title: "All American",
    image: "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/xlkrst9mb81r4gdzn6pm2gfcbpl.jpg"
  },
  {
    id: 3,
    title: "Será Isso Amor?",
    image: "https://m.media-amazon.com/images/M/MV5BNWU2OTU0MjgtZjczYy00NTFkLWI0MTAtZTJiYjg0NDdkNDA1XkEyXkFqcGc@._V1_.jpg"
  },
  {
    id: 4,
    title: "Smallville",
    image: "https://m.media-amazon.com/images/M/MV5BZDU0ZDVjOTItMDNkMy00YTI0LWFjYzItY2M1NjU5NjAzZGViXkEyXkFqcGc@._V1_.jpg"
  }
]
 
const filmes = [
  {
    id: 1,
    title: "Matilda",
    image: "https://br.web.img2.acsta.net/c_310_420/pictures/210/123/21012312_20130613132958221.jpg"
  },
  {
    id: 2,
    title: "A Princesa e o Sapo",
    image: "https://br.web.img3.acsta.net/medias/nmedia/18/87/89/74/19962669.jpg"
  },
  {
    id: 3,
    title: "Velozes e Furiosos 9",
    image: "https://br.web.img3.acsta.net/pictures/21/04/14/19/06/3385237.jpg"
  },
  {
    id: 4,
    title: "Juntos e Misturados",
    image: "https://m.media-amazon.com/images/M/MV5BODJiMWNjNWYtZDZjMy00ZDdiLWJjNjEtMmI0NGM5OThhMjk3XkEyXkFqcGc@._V1_.jpg"
  }
]
 
export default function Index() {
  return (
 
    <SafeAreaView style={style.container}>
 
      <View>
        <View style={style.senaiFlix}>
          <Text style={style.mainTitle}>SENAI</Text>
          <Text style={style.mainTitle2}>FLIX</Text>
        </View>
        <Text style={style.welcomeText}>Bem vindo ao seu catálogo de filmes e séries.</Text>
      </View>
 
      <View style={style.section}>
        <Text style={style.sectionTitle}>Em Alta</Text>
 
        <FlatList
          contentContainerStyle={style.movieList}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filmesEmAlta}
          renderItem={(({ item }) => (
 
            <View style={style.movieItem}>
              <Image style={style.movieImage} source={{ uri: item.image }} />
              <Text style={style.movieTitle}>{item.title}</Text>
            </View>
 
          ))}>
 
 
        </FlatList>
      </View>
 
      <View style={style.section}>
        <Text style={style.sectionTitle}>Séries</Text>
 
        <FlatList
          contentContainerStyle={style.movieList}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={series}
          renderItem={(({ item }) => (
 
            <View style={style.movieItem}>
              <Image style={style.movieImage} source={{ uri: item.image }} />
              <Text style={style.movieTitle}>{item.title}</Text>
            </View>
 
          ))}>
 
 
        </FlatList>
      </View>
 
      <View style={style.section}>
        <Text style={style.sectionTitle}>Filmes</Text>
 
        <FlatList
          contentContainerStyle={style.movieList}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filmes}
          renderItem={(({ item }) => (
 
            <View style={style.movieItem}>
              <Image style={style.movieImage} source={{ uri: item.image }} />
              <Text style={style.movieTitle}>{item.title}</Text>
            </View>
 
          ))}>
 
 
        </FlatList>
      </View>
 
    </SafeAreaView>
  );
}
 
const style = StyleSheet.create({
  container: {
    backgroundColor: "#000",
    flex: 1, //Ocupa a tela inteira
    paddingHorizontal: 10
  },
  senaiFlix: {
    flexDirection: "row"
  },
  mainTitle: {
    color: "#C70000",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 5
  },
  mainTitle2: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold"
  },
  welcomeText: {
    color: "#fff",
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 20
  },
  movieImage: {
    width: 100,
    height: 160
  },
  movieTitle: {
    color: "#fff",
    marginTop: 5,
    fontSize: 14,
    fontWeight: 400,
    flexWrap: "wrap"
  },
  movieItem: {
    width: 100
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },
  movieList: {
    gap: 15
  },
  section: {
    marginBottom: 30
  }
})
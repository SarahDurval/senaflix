import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function ItemPage() {
  return (
    <View>
      <Text>Página do item</Text>

      <Link href={"/"}>
        <Text>Voltar para página anterior</Text>
      </Link>
    </View>
  );
}
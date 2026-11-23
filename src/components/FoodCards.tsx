import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";

type FoodCardsProps = {
  name: string;
  price: number;
  image: number;
  onAdd: () => void;
};

export default function FoodCards({
  name,
  price,
  image,
  onAdd,
}: FoodCardsProps) {
  return (
    <View className="mb-5 w-[48%] rounded-2xl bg-cocoa-100 p-4">
      <Image
        source={image}
        contentFit="cover"
        style={{ width: "100%", height: 128, borderRadius: 12 }}
      />

      <Text className="mt-3 text-lg font-bold text-cocoa-900">{name}</Text>

      <Text className="mt-1 font-bold text-cocoa-700">
        R$ {price.toFixed(2)}
      </Text>
      <TouchableOpacity
        onPress={onAdd}
        className="mt-4 items-center rounded-xl bg-cocoa-700 py-3"
      >
        <Text className="text-center font-bold text-cocoa-50">Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}

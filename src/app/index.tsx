import { useState } from "react";
import { Image } from "expo-image";
import {
  FlatList,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import FoodCards from "../components/FoodCards";
import { foods } from "../constants/foods";

type Food = (typeof foods)[number];

type OfferProduct = {
  name: string;
  emoji: string;
  quantity: number;
};

type SpecialOffer = {
  id: string;
  title: string;
  description: string;
  products: OfferProduct[];
  promoPrice: number;
  image: number;
};

type CartItem = {
  name: string;
  emoji: string;
  price: number;
  details?: string;
};

const specialOffers: SpecialOffer[] = [
  {
    id: "tradicional",
    title: "Brigadeiro Clássico",
    description: "Kit com 30 unidades do brigadeiro tradicional brasileiro!",
    products: [
      { name: "Brigadeiro Tradicional", emoji: "🍫", quantity: 30 },
    ],
    promoPrice: 30.00,
    image: require("../../assets/images/ofertas/brigadeiros_classicos.webp"),
  },
  {
    id: "misto",
    title: "Meio-a-meio",
    description: "Kit com 30 unidades, 15 de Chocolate Preto e 15 de Chocolate Branco",
    products: [
      { name: "Brigadeiro de Chocolate Preto", emoji: "🍫", quantity: 15 },
      { name: "Brigadeiro de Chocolate Branco", emoji: "🤍", quantity: 15 },
    ],
    promoPrice: 25.00,
    image: require("../../assets/images/ofertas/brigadeiros_meio_a_meio.webp"),
  },
  {
    id: "especial",
    title: "Brigadeiros Especiais",
    description: "Kit com 30 unidades, 10 de Doce de Leite, 10 de Coco e 10 de Pistache",
    products: [
      { name: "Brigadeiro de Doce de Leite", emoji: "🍯", quantity: 10 },
      { name: "Brigadeiro de Coco", emoji: "🥥", quantity: 10 },
      { name: "Brigadeiro de Pistache", emoji: "💚", quantity: 10 },
    ],
    promoPrice: 35.00,
    image: require("../../assets/images/ofertas/brigadeiros_especiais.webp"),
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const offerWidth = width - 40;
  const [activeOffer, setActiveOffer] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [purchaseMessage, setPurchaseMessage] = useState<string | null>(null);

  function addToCart(food: Food) {
    setPurchaseMessage(null);
    setCart((current) => [
      ...current,
      { name: food.name, emoji: food.emoji, price: food.price },
    ]);
  }
  function addOfferToCart(offer: SpecialOffer) {
    setPurchaseMessage(null);
    const details = offer.products
      .map(({ name, quantity }) => `${quantity}x ${name}`)
      .join(", ");

    setCart((current) => [
      ...current,
      {
        name: offer.title,
        emoji: "🎁",
        price: offer.promoPrice,
        details,
      },
    ]);
  }

  function completePurchase() {
    if (cart.length === 0) {
      return;
    }

    setPurchaseMessage(
      `Pedido no valor de R$ ${total.toFixed(2)}. Nenhum pagamento foi processado.`,
    );
    setCart([]);
  }

  function removeFromCart(index: number) {
    setCart((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <ScrollView
    className="flex-1 bg-cocoa-50 px-5"
    showsVerticalScrollIndicator={false}>
  <View className="mb-6 mt-8">

  <Text className="mt-1 text-3xl font-bold text-cocoa-900">
    O que deseja comer hoje?
  </Text>

  <Text className="mt-2 text-base font-bold text-cocoa-700">
    Itens no carrinho: {cart.length}
  </Text>

</View>

<FlatList
  data={specialOffers}
  horizontal
  pagingEnabled
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.id}
  onMomentumScrollEnd={(event) => {
    const page = Math.round(
      event.nativeEvent.contentOffset.x / offerWidth,
    );
    setActiveOffer(page);
  }}
  renderItem={({ item }) => (
    <View style={{ width: offerWidth }} className="pr-2">
      <View className="min-h-56 rounded-3xl bg-cocoa-700 p-6">
        <Text className="text-center font-bold text-cocoa-100">
          OFERTA ESPECIAL
        </Text>

        <Image
          source={item.image}
          contentFit="cover"
          className="mt-3"
          style={{ width: "100%", aspectRatio: 15 / 10, borderRadius: 10 }}
        />

        <Text className="mt-2 text-3xl font-bold text-cocoa-50">
          {item.title}
        </Text>

        <Text className="mt-2 text-base text-cocoa-100">
          {item.description}
        </Text>

        <Text className="mt-3 text-lg font-bold text-cocoa-50">
           R$ {item.promoPrice.toFixed(2)}
        </Text>

        <TouchableOpacity
          onPress={() => addOfferToCart(item)}
          className="mt-5 self-start rounded-xl bg-cocoa-50 px-5 py-3"
        >
          <Text className="font-bold text-cocoa-800">
            Adicionar ao pedido
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )}
/>

<View className="mt-3 flex-row justify-center">
  {specialOffers.map((offer, index) => (
    <View
      key={offer.id}
      className={`mx-1 h-2 w-2 rounded-full ${
        activeOffer === index ? "bg-cocoa-700" : "bg-cocoa-200"
      }`}
    />
  ))}
</View>

<Text className="mb-4 mt-8 text-2xl font-bold text-cocoa-900">
  Categorias
</Text>

<View className="flex-row justify-between">

<TouchableOpacity className="w-[30%] items-center rounded-2xl bg-cocoa-100 py-4">

<Text className="text-4xl">
  🍔
</Text>

<Text className="mt-2 text-cocoa-800">
  Branco
</Text>

</TouchableOpacity>

<TouchableOpacity className="w-[30%] items-center rounded-2xl bg-cocoa-100 py-4">

<Text className="text-4xl">
  🍕
</Text>

<Text className="mt-2 text-cocoa-800">
  Preto
</Text>

</TouchableOpacity>

<TouchableOpacity className="w-[30%] items-center rounded-2xl bg-cocoa-100 py-4">

<Text className="text-4xl">
  🥤
</Text>

<Text className="mt-2 text-cocoa-800">
  Especial
</Text>

</TouchableOpacity>


</View>

<Text className="mb-4 mt-8 text-2xl font-bold text-cocoa-900">
  Mais pedidos
</Text>

<View className="flex-row flex-wrap justify-between">
  {foods.map((food) => (
    <FoodCards
      key={food.id}
      name={food.name}
      price={food.price}
      emoji={food.emoji}
      onAdd={() => addToCart(food)}
    />
  ))}
</View>

<Text className="mb-4 mt-8 text-2xl font-bold text-cocoa-900">
  Seu pedido
</Text>
{cart.length === 0 ? (
  <Text className="mb-4 rounded-xl bg-cocoa-100 p-4 text-cocoa-700">
    Seu carrinho está vazio. Adicione um produto para montar seu pedido.
  </Text>
) : (
  cart.map((item, index) => (
<View
  key={index}
  className="mb-3 flex-row items-center justify-between rounded-xl bg-cocoa-100 p-4">

<View className="mr-3 flex-1">
  <Text className="text-cocoa-900">
    {item.emoji} {item.name}
  </Text>
  {item.details ? (
    <Text className="mt-1 text-sm text-cocoa-600">
      {item.details}
    </Text>
  ) : null}
</View>

<Text className="font-bold text-cocoa-700">
  R$ {item.price.toFixed(2)}
</Text>

<TouchableOpacity
  onPress={() => removeFromCart(index)}
  className="ml-2 rounded-lg px-2 py-2"
>
  <Text className="font-bold text-red-700">
    Remover
  </Text>
</TouchableOpacity>

</View>
  ))
)}

<View className="mb-8 mt-2 rounded-xl bg-cocoa-100 p-4">
  <View className="flex-row items-center justify-between">
    <Text className="text-lg font-bold text-cocoa-900">Total do pedido</Text>
    <Text className="text-lg font-bold text-cocoa-700">
      R$ {total.toFixed(2)}
    </Text>
  </View>

  <TouchableOpacity
    onPress={completePurchase}
    disabled={cart.length === 0}
    className={`mt-4 items-center rounded-xl bg-cocoa-700 px-5 py-3 ${
      cart.length === 0 ? "opacity-50" : ""
    }`}
  >
    <Text className="font-bold text-cocoa-50">Realizar compra</Text>
  </TouchableOpacity>

</View>

<Modal
  visible={purchaseMessage !== null}
  animationType="fade"
  presentationStyle="fullScreen"
  onRequestClose={() => setPurchaseMessage(null)}
>
  <View className="flex-1 items-center justify-center bg-cocoa-50 px-6">
    <View className="w-full max-w-md items-center rounded-3xl bg-cocoa-100 p-8">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-green-500">
        <Text className="text-3xl font-bold text-cocoa-50">✓</Text>
      </View>

      <Text className="mt-5 text-center text-2xl font-bold text-cocoa-900">
        Pedido realizado com sucesso!
      </Text>

      {purchaseMessage ? (
        <Text className="mt-3 text-center text-cocoa-700">
          {purchaseMessage}
        </Text>
      ) : null}

      <TouchableOpacity
        onPress={() => setPurchaseMessage(null)}
        className="mt-6 w-full items-center rounded-xl bg-cocoa-700 px-5 py-3"
      >
        <Text className="font-bold text-cocoa-50">Fechar</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

</ScrollView>
  )
}

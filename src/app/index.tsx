import { Image } from "expo-image";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  FlatList,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import FoodCards from "../components/FoodCards";
import { foodCategories, foods, type FoodCategory } from "../constants/foods";

type Food = (typeof foods)[number];

type OfferProduct = {
  foodId: Food["id"];
  name: string;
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
  type: "product" | "offer";
  id: number | string;
  name: string;
  price: number;
  quantity: number;
  unitsPerItem: number;
  details?: string;
  emoji?: string;
};

const MAX_OFFER_WIDTH = 560;

const categoryEmojis: Record<FoodCategory | "Todas", string> = {
  Todas: "🍫",
  Preto: "🤎",
  Branco: "🤍",
  Especiais: "✨",
};

function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

function subscribeToHydration() {
  return () => {};
}

function getHydrationSnapshot() {
  return true;
}

function getServerHydrationSnapshot() {
  return false;
}

const specialOffers: SpecialOffer[] = [
  {
    id: "tradicional",
    title: "Brigadeiro Clássico",
    description: "Kit com 30 unidades do brigadeiro tradicional brasileiro!",
    products: [{ foodId: 1, name: "Brigadeiro Tradicional", quantity: 30 }],
    promoPrice: 40.5,
    image: require("../../assets/images/ofertas/brigadeiros_classicos.webp"),
  },
  {
    id: "misto",
    title: "Meio-a-meio",
    description:
      "Kit com 30 unidades, 15 de Chocolate Preto e 15 de Chocolate Branco",
    products: [
      { foodId: 1, name: "Brigadeiro de Chocolate Preto", quantity: 15 },
      { foodId: 2, name: "Brigadeiro de Chocolate Branco", quantity: 15 },
    ],
    promoPrice: 40.5,
    image: require("../../assets/images/ofertas/brigadeiros_meio_a_meio.webp"),
  },
  {
    id: "especial",
    title: "Brigadeiros Especiais",
    description:
      "Kit com 30 unidades, 10 de Doce de Leite, 10 de Coco e 10 de Pistache",
    products: [
      { foodId: 4, name: "Brigadeiro de Doce de Leite", quantity: 10 },
      { foodId: 5, name: "Brigadeiro de Coco", quantity: 10 },
      { foodId: 6, name: "Brigadeiro de Pistache", quantity: 10 },
    ],
    promoPrice: 103.5,
    image: require("../../assets/images/ofertas/brigadeiros_especiais.webp"),
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const offerWidth = Math.min(width - 40, MAX_OFFER_WIDTH);
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getServerHydrationSnapshot,
  );
  const offerListRef = useRef<FlatList<SpecialOffer>>(null);
  const [activeOffer, setActiveOffer] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [purchaseMessage, setPurchaseMessage] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    FoodCategory | "Todas"
  >("Todas");

  const normalizedSearch = normalizeSearchText(searchText.trim());
  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      selectedCategory === "Todas" || food.category === selectedCategory;
    const matchesSearch = normalizeSearchText(
      `${food.name} ${food.category}`,
    ).includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  function addToCart(food: Food) {
    setPurchaseMessage(null);
    setCart((current) => {
      const next = current.map((item) => ({ ...item }));
      const product = next.find(
        (item) => item.type === "product" && item.id === food.id,
      );

      if (product) {
        product.quantity += 1;
      } else {
        next.push({
          type: "product",
          id: food.id,
          name: food.name,
          price: food.price,
          quantity: 1,
          unitsPerItem: 1,
        });
      }

      for (const offer of specialOffers) {
        const bundleCount = Math.min(
          ...offer.products.map(({ foodId, quantity }) => {
            const cartProduct = next.find(
              (item) => item.type === "product" && item.id === foodId,
            );
            return Math.floor((cartProduct?.quantity ?? 0) / quantity);
          }),
        );

        if (bundleCount === 0) {
          continue;
        }

        for (const offerProduct of offer.products) {
          const cartProduct = next.find(
            (item) =>
              item.type === "product" && item.id === offerProduct.foodId,
          );
          if (cartProduct) {
            cartProduct.quantity -= offerProduct.quantity * bundleCount;
          }
        }

        const details = offer.products
          .map(({ name, quantity }) => `${quantity}x ${name}`)
          .join(", ");
        const cartOffer = next.find(
          (item) => item.type === "offer" && item.id === offer.id,
        );

        if (cartOffer) {
          cartOffer.quantity += bundleCount;
        } else {
          next.push({
            type: "offer",
            id: offer.id,
            name: offer.title,
            price: offer.promoPrice,
            quantity: bundleCount,
            unitsPerItem: offer.products.reduce(
              (sum, product) => sum + product.quantity,
              0,
            ),
            details,
            emoji: "🎁",
          });
        }
      }

      return next.filter((item) => item.type === "offer" || item.quantity > 0);
    });
  }
  function addOfferToCart(offer: SpecialOffer) {
    setPurchaseMessage(null);
    const details = offer.products
      .map(({ name, quantity }) => `${quantity}x ${name}`)
      .join(", ");

    setCart((current) => {
      const existingOffer = current.find(
        (item) => item.type === "offer" && item.id === offer.id,
      );

      if (existingOffer) {
        return current.map((item) =>
          item.type === "offer" && item.id === offer.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...current,
        {
          type: "offer",
          id: offer.id,
          name: offer.title,
          emoji: "🎁",
          price: offer.promoPrice,
          quantity: 1,
          unitsPerItem: offer.products.reduce(
            (sum, product) => sum + product.quantity,
            0,
          ),
          details,
        },
      ];
    });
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
      current.flatMap((item, itemIndex) => {
        if (itemIndex !== index) {
          return [item];
        }

        return item.quantity > 1
          ? [{ ...item, quantity: item.quantity - 1 }]
          : [];
      }),
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartUnitCount = cart.reduce(
    (sum, item) => sum + item.unitsPerItem * item.quantity,
    0,
  );

  return (
    <ScrollView
      className="flex-1 bg-cocoa-50 px-5"
      showsVerticalScrollIndicator={false}
    >
      <View className="mb-6 mt-8">
        <Text className="mt-2 text-base font-bold text-cocoa-700">
          Olá! Seja bem-vindo à Brigadelivery.
        </Text>

        <Text className="mt-1 text-3xl font-bold text-cocoa-900">
          O que deseja comer hoje?
        </Text>

        <Text className="mt-2 text-base font-bold text-cocoa-700">
          Itens no carrinho: {cartUnitCount}
        </Text>
      </View>

      <FlatList
        ref={offerListRef}
        style={
          isHydrated ? { width: offerWidth, alignSelf: "center" } : undefined
        }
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
          <View
            style={isHydrated ? { width: offerWidth } : undefined}
            className="pr-2"
          >
            <View className="min-h-56 rounded-3xl bg-cocoa-700 p-6">
              <Text className="text-center font-bold text-cocoa-100">
                OFERTA ESPECIAL
              </Text>

              <Image
                source={item.image}
                contentFit="cover"
                className="mt-3"
                style={{
                  width: "100%",
                  aspectRatio: 15 / 10,
                  borderRadius: 10,
                }}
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
          <TouchableOpacity
            key={offer.id}
            onPress={() => {
              offerListRef.current?.scrollToOffset({
                offset: index * offerWidth,
                animated: true,
              });
              setActiveOffer(index);
            }}
            hitSlop={8}
          >
            <View
              className={`mx-1 h-2 w-2 rounded-full ${
                activeOffer === index ? "bg-cocoa-700" : "bg-cocoa-200"
              }`}
            />
          </TouchableOpacity>
        ))}
      </View>

      <Text className="mb-1 mt-8 text-2xl font-bold text-cocoa-900">
        Categorias
      </Text>

      <View className="mt-2 flex-row items-center rounded-xl bg-cocoa-100 px-4">
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Buscar produto ou categoria..."
          placeholderTextColor="#80604C"
          autoCapitalize="none"
          returnKeyType="search"
          className="flex-1 py-3 text-cocoa-900"
        />
        {searchText.length > 0 ? (
          <TouchableOpacity
            onPress={() => setSearchText("")}
            hitSlop={8}
            className="ml-2 h-8 w-8 items-center justify-center rounded-full bg-cocoa-200"
          >
            <Text className="text-lg font-bold text-cocoa-800">×</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-4"
        contentContainerStyle={{ gap: 12 }}
      >
        {(["Todas", ...foodCategories] as const).map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              className={`w-28 items-center rounded-2xl p-3 ${
                isSelected ? "bg-cocoa-700" : "bg-cocoa-100"
              }`}
            >
              <Text className="text-4xl">{categoryEmojis[category]}</Text>
              <Text
                className={`mt-2 text-center font-medium ${
                  isSelected ? "text-cocoa-50" : "text-cocoa-800"
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text className="mb-4 mt-8 text-2xl font-bold text-cocoa-900">
        Pedidos populares
      </Text>

      <View className="flex-row flex-wrap justify-between">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <FoodCards
              key={food.id}
              name={food.name}
              price={food.price}
              image={food.image}
              onAdd={() => addToCart(food)}
            />
          ))
        ) : (
          <Text className="mb-4 w-full rounded-xl bg-cocoa-100 p-4 text-cocoa-700">
            Nenhum produto encontrado. Tente outra busca ou categoria.
          </Text>
        )}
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
            key={`${item.type}-${item.id}`}
            className="mb-3 flex-row items-center justify-between rounded-xl bg-cocoa-100 p-4"
          >
            <View className="mr-3 flex-1">
              <Text className="text-cocoa-900">
                {item.emoji ? `${item.emoji} ` : ""}
                {item.quantity}x {item.name}
              </Text>
              {item.details ? (
                <Text className="mt-1 text-sm text-cocoa-600">
                  {item.details}
                </Text>
              ) : null}
            </View>

            <Text className="font-bold text-cocoa-700">
              R$ {(item.price * item.quantity).toFixed(2)}
            </Text>

            <TouchableOpacity
              onPress={() => removeFromCart(index)}
              className="ml-2 rounded-lg px-2 py-2"
            >
              <Text className="font-bold text-red-700">Remover</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <View className="mb-8 mt-2 rounded-xl bg-cocoa-100 p-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-cocoa-900">
            Total do pedido
          </Text>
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
  );
}

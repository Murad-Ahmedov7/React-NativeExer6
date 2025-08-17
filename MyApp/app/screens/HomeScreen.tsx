import { allProducts } from "@/data/allProducts";
import { Product } from "@/models/product.model";
import { useState } from "react";
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen({ navigation }: any) {
  const [products, setProducts] = useState<Product[]>(allProducts);

  const handleUpdate = (product: any) => {
    setProducts(
      products.map((p) => (p.id == product.id ? { ...p, ...product } : p))
    );
  };

 const handleAdd = (newProduct: any) => {
  const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;
  setProducts([...products, { ...newProduct, id: newId }]);
};

  const navigationHandler = (item: any) => {
    navigation.navigate("ProductDetails", {
      product: item,
      onUpdate: handleUpdate,
    });
  };

  const navigationAdd = () => {
    navigation.navigate("Add", { onAdd: handleAdd });
  };

  return (
    <SafeAreaView style={{ flex: 1, paddingTop: StatusBar.currentHeight }}>
      <View style={{ flex: 1 }}>
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                alignItems: "center",
                marginVertical: 24,
              }}
            >
              <View style={{ flexDirection: "row", gap: 10 }}>
                <Text style={{ fontSize: 20 }}>{item.name}</Text>
                <Text style={{ fontSize: 20 }}>{item.price}$</Text>
              </View>

              <Text style={{ fontSize: 20, width: 300, fontWeight: "bold" }}>
                {item.description}
              </Text>

              

              <TouchableOpacity
                style={{
                  marginTop: 24,
                  borderWidth: 2,
                  paddingVertical: 5,
                  paddingHorizontal: 4,
                  borderRadius: 10,
                  backgroundColor: "skyblue",
                  borderColor: "#70807fff",
                }}
                onPress={() => navigationHandler(item)}
              >
                <Text
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                >
                  Go Product Details
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
        <View style={{ alignItems: "center" }}>
          <TouchableOpacity
            style={{
              borderWidth: 2,
              paddingVertical: 10,
              borderRadius: 10,
              backgroundColor: "#d15757ff",
              borderColor: "#5a6d6cff",
              width: 200,
              marginBottom:20,
              alignItems: "center",

            }}
            onPress={() => navigationAdd()}
          >
            <Text
              style={{
                fontWeight: "bold",
                color: "white",
              }}
            >
              Go Add Product
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

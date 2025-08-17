import { useRoute } from "@react-navigation/native";
import { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";

export default function ProductDetailsScreen({ navigation }: any) {
  const route = useRoute();
  const { product, onUpdate }: any = route.params;

  const [newName, setNewName] = useState<string>(product.name);
  const [newPrice, setNewPrice] = useState<number>(product.price);
  const [newDescription, setNewDescription] = useState<string>(
    product.description
  );


  const handleUpdate = () => {
    const updatedProduct = {
      ...product,
      name: newName,
      price: newPrice,
      description: newDescription,
    };
    onUpdate(updatedProduct);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, paddingTop: StatusBar.currentHeight }}>
         <KeyboardAvoidingView style={{flex:1}}>
      <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
       
          <View style={{ width: "80%", marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>
              Name:
            </Text>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              style={{
                fontSize: 18,
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderColor: "#70807fff",
                backgroundColor: "#f8f8f8",
              }}
            />
          </View>


     
          <View style={{ width: "80%", marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>
              Price:
            </Text>
            <TextInput
              value={newPrice.toString()}
              onChangeText={(text) => setNewPrice(Number(text))}
              style={{
                fontSize: 18,
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderColor: "#70807fff",
                backgroundColor: "#f8f8f8",
              }}
            />
          </View>

      
          <View style={{ width: "80%", marginBottom: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>
              Description:
            </Text>
            <TextInput
              value={newDescription}
              onChangeText={setNewDescription}
              multiline //texti 1 nece setirde yazmasi ucundur
              style={{
                fontSize: 18,
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderColor: "#70807fff",
                backgroundColor: "#f8f8f8",
                minHeight: 80,
              }}
            />
          </View>
       

        <TouchableOpacity
          onPress={handleUpdate}
          style={{
            marginTop: 20,
            backgroundColor: "#4CAF50",
            paddingVertical: 10,
            paddingHorizontal: 30,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
            Save
          </Text>
        </TouchableOpacity>
      </View>
       </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

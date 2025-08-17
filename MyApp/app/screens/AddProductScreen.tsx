import { useRoute } from "@react-navigation/native";
import { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";

export default function AddProductScreen({navigation}:any){
 const route = useRoute();
   const { onAdd }: any = route.params;
 
   const [name, setName] = useState<string>("");
   const [price, setPrice] = useState<number>(0);
   const [description, setDescription] = useState<string>("");
 
   const handleAdd = () => {
     const newProduct = {
        
        name,
        price,
        description
     };
     onAdd(newProduct)
      navigation.goBack();
   };
 
   return (
     <SafeAreaView style={{ flex: 1, paddingTop: StatusBar.currentHeight }}>
       <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
      
         <View style={{ width: "80%", marginBottom: 20 }}>
           <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>Name:</Text>
           <TextInput
           placeholder="e.g. Milk"
             value={name}
             onChangeText={setName}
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
           <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>Price:</Text>
           <TextInput
             value={price.toString()}
             onChangeText={(text) => setPrice(Number(text))}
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
           <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 6 }}>Description:</Text>
           <TextInput
           placeholder="Enter a short product description"
             value={description}
             onChangeText={setDescription}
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
           onPress={handleAdd}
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
     </SafeAreaView>
   )
}
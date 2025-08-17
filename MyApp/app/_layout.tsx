
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import HomeScreen from './screens/HomeScreen'
import ProductDetailsScreen from './screens/ProductDetailsScreen'
import AddProductScreen from './screens/AddProductScreen'

const Stack=createNativeStackNavigator()

export default function App(){
  return(
    <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen name='Home' component={HomeScreen}/>
      <Stack.Screen name='ProductDetails' component={ProductDetailsScreen}/>
      <Stack.Screen name='Add' component={AddProductScreen}/>

    </Stack.Navigator>
  )
}
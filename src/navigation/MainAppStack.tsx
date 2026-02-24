import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './AuthStack/Stack';
import Home from '../Home/screens/Home';

const Stack = createNativeStackNavigator();

const MainAppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Auth" component={AuthStack} />
      <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator>
  );
};
export default MainAppStack;

import { Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/types';
import { styles } from '../styles/style';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type HomeRouteProp = RouteProp<RootStackParamList, 'Home'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Home = () => {
  const navigate = useNavigation<NavigationProp>();

  const route = useRoute<HomeRouteProp>();
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.nameText}>{user.firstName}</Text>
      <TouchableOpacity onPress={() => navigate.navigate('Auth', { screen: 'Login' })}>
        <Text style={styles.logoutButton}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;

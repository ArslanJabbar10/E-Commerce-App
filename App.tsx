import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainAppStack from './src/navigation/MainAppStack';

const App = () => {
  return (
    <NavigationContainer>
      <MainAppStack />
    </NavigationContainer>
  );
};

export default App;

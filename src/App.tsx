import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';

// Screens
import MainMenu from './screens/MainMenu';
import Lobby from './screens/Lobby';
import WordReveal from './screens/WordReveal';
import Discussion from './screens/Discussion';
import Voting from './screens/Voting';
import Results from './screens/Results';

// Types
import {RootStackParamList} from './types/navigation';

const Stack = createStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="MainMenu"
          screenOptions={{
            headerShown: false,
            cardStyle: {backgroundColor: '#1F2937'},
          }}>
          <Stack.Screen name="MainMenu" component={MainMenu} />
          <Stack.Screen name="Lobby" component={Lobby} />
          <Stack.Screen name="WordReveal" component={WordReveal} />
          <Stack.Screen name="Discussion" component={Discussion} />
          <Stack.Screen name="Voting" component={Voting} />
          <Stack.Screen name="Results" component={Results} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;

import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../components/screen/HomeScreen';
import DetailsScreen from '../components/screen/DetailsScreen';
import SplashScreen from '../components/screen/SplashScreen';
import RegisterScreen from '../components/screen/RegisterScreen';
import LoginScreen from '../components/screen/LoginScreen';
import EmailVerificationScreen from '../components/screen/EmailVerificationScreen';
import OnboardingScreen from '../components/screen/OnboardingScreen';
import { colors } from '../stylesheet/styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, View } from 'react-native';

export type RootStackParamList = {
  Splash: undefined;
  Register: undefined;
  Login: undefined;
  EmailVerification: { email: string } | undefined;
  Onboarding: undefined;
  Home: undefined;
  Details: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.white,
    primary: colors.primaryColor,
    text: colors.textColor,
  },
};

export default function AppNavigator() {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.white,
        paddingBottom: Platform.OS === 'ios' ? 0 : insets?.bottom ?? 0,
      }}
    >
      <NavigationContainer theme={theme}>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen
            name="EmailVerification"
            component={({ route, navigation }: any) => (
              <EmailVerificationScreen
                email={route?.params?.email ?? ''}
                onVerify={async () => {}}
                onResend={async () => {}}
                onBack={() => navigation.goBack()}
              />
            )}
          />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Details" component={DetailsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

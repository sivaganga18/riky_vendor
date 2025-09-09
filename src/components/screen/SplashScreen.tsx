import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import ContainerView from '../common/ContainerView';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../stylesheet/styles';

export default function SplashScreen() {
  const navigation = useNavigation<any>();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('EmailVerification');
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ContainerView>
      <View style={styles.container}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />
      </View>
    </ContainerView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
});

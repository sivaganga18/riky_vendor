import React from 'react';
import {View, Text} from 'react-native';
import {globalStyles} from '../../stylesheet/styles';
import ContainerView from '../common/ContainerView';

export default function DetailsScreen() {
  return (
    <ContainerView>
      <View style={[globalStyles.screen, globalStyles.center]}>
        <Text style={globalStyles.text}>Details Screen</Text>
      </View>
    </ContainerView>
  );
}

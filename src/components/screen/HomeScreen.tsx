import React, {useState} from 'react';
import {View, Text, Button} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../navigation/AppNavigator';
import {globalStyles} from '../../stylesheet/styles';
import {TextField} from '../common';
import ContainerView from '../common/ContainerView';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: Props) {
  const [name, setName] = useState('');
  return (
    <ContainerView>
      <View style={globalStyles.screen}>
        <Text style={globalStyles.text}>Company Name</Text>
        <TextField
          required
          placeholder="Your Company Ltd"
          value={name}
          onChangeText={setName}
        />
        <Button title="Go to Details" onPress={() => navigation.navigate('Details')} />
      </View>
    </ContainerView>
  );
}

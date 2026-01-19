import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateDraft } from '../redux/profileSlice';
import { RootState } from '../redux/store';
import { useState } from 'react';

export default function StepTwo({ navigation }: any) {
  const dispatch = useDispatch();
  const draft = useSelector((state: RootState) => state.profile.draft);

  const [city, setCity] = useState(draft.city || '');
  const [state, setState] = useState(draft.state || '');
  const [country, setCountry] = useState(draft.country || '');

  const onNext = () => {
    if (!city || !state || !country) {
      Alert.alert('All fields are required');
      return;
    }

    dispatch(
      updateDraft({
        city,
        state,
        country,
      })
    );

    navigation.navigate('StepThree');
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>
        Address Information
      </Text>

      <TextInput
        placeholder="City"
        value={city}
        onChangeText={setCity}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <TextInput
        placeholder="State"
        value={state}
        onChangeText={setState}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <TextInput
        placeholder="Country"
        value={country}
        onChangeText={setCountry}
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />

      <Button title="Next" onPress={onNext} />

      <View style={{ marginTop: 10 }}>
        <Button title="Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

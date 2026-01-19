import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateDraft } from '../redux/profileSlice';
import { RootState } from '../redux/store';
import { useEffect, useState } from 'react';

export default function StepOne({ navigation, route }: any) {
  const dispatch = useDispatch();
  const draft = useSelector((state: RootState) => state.profile.draft);

  // 👇 edit data comes from Home screen
  const editData = route?.params?.editData;

  const [fullName, setFullName] = useState(draft.fullName || '');
  const [email, setEmail] = useState(draft.email || '');
  const [age, setAge] = useState(draft.age ? String(draft.age) : '');

  // 👇 THIS IS WHERE YOU ADD IT
  useEffect(() => {
    if (editData) {
      dispatch(updateDraft(editData));
      setFullName(editData.fullName || '');
      setEmail(editData.email || '');
      setAge(editData.age ? String(editData.age) : '');
    }
  }, []);

  const onNext = () => {
    if (!fullName || !email || !age) {
      Alert.alert('All fields are required');
      return;
    }

    dispatch(
      updateDraft({
        fullName,
        email,
        age: Number(age),
      })
    );

    navigation.navigate('StepTwo');
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>
        Basic Information
      </Text>

      <TextInput
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginBottom: 12, padding: 8 }}
      />

      <TextInput
        placeholder="Age"
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />

      <Button title="Next" onPress={onNext} />
    </View>
  );
}

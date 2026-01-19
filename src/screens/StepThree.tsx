import { View, Text, Button, Alert, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import {
  addProfile,
  resetDraft,
  startLoading,
  stopLoading,
} from '../redux/profileSlice';

export default function StepThree({ navigation }: any) {
  const dispatch = useDispatch();

  const draft = useSelector(
    (state: RootState) => state.profile.draft
  );

  const loading = useSelector(
    (state: RootState) => state.profile.loading
  );

  const onSubmit = () => {
    if (
      !draft.fullName ||
      !draft.email ||
      !draft.age ||
      !draft.city ||
      !draft.state ||
      !draft.country
    ) {
      Alert.alert('Incomplete data');
      return;
    }

    dispatch(startLoading());

    const profileData = {
      id: Date.now().toString(),
      fullName: draft.fullName,
      email: draft.email,
      age: draft.age,
      city: draft.city,
      state: draft.state,
      country: draft.country,
    };

    // simulate API call
    setTimeout(() => {
      dispatch(addProfile(profileData));
      dispatch(resetDraft());
      dispatch(stopLoading());
      navigation.navigate('Home');
    }, 1000);
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>
        Summary
      </Text>

      <Text>Full Name: {draft.fullName}</Text>
      <Text>Email: {draft.email}</Text>
      <Text>Age: {draft.age}</Text>
      <Text>City: {draft.city}</Text>
      <Text>State: {draft.state}</Text>
      <Text>Country: {draft.country}</Text>

      {loading && (
        <View style={{ marginVertical: 20 }}>
          <ActivityIndicator size="large" />
        </View>
      )}

      <Button title="Submit" onPress={onSubmit} />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Edit"
          onPress={() => navigation.goBack()}
        />
      </View>
    </View>
  );
}

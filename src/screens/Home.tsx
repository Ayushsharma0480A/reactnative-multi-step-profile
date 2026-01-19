import { View, Text, Button, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { deleteProfile } from '../redux/profileSlice';

export default function Home({ navigation }: any) {
  const dispatch = useDispatch();

  const profiles = useSelector(
    (state: RootState) => state.profile.profiles
  );

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, marginBottom: 16 }}>
        User Profiles
      </Text>

      <FlatList
        data={profiles}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text>No profiles added yet</Text>
        }
        renderItem={({ item }) => (
          <View
            style={{
              padding: 12,
              borderWidth: 1,
              borderRadius: 6,
              marginBottom: 12,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
              {item.fullName}
            </Text>
            <Text>{item.email}</Text>

            <View style={{ marginTop: 8 }}>
              <Button
                title="Edit"
                onPress={() =>
                  navigation.navigate('StepOne', {
                    editData: item,
                  })
                }
              />
            </View>

            <View style={{ marginTop: 6 }}>
              <Button
                title="Delete"
                onPress={() => dispatch(deleteProfile(item.id))}
              />
            </View>
          </View>
        )}
      />

      <Button
        title="+ Add Profile"
        onPress={() => navigation.navigate('StepOne')}
      />
    </View>
  );
}

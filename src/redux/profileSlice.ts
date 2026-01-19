import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  age: number;
  city: string;
  state: string;
  country: string;
}

interface ProfileState {
  profiles: Profile[];
  draft: Partial<Profile>;
  loading: boolean;
}

const initialState: ProfileState = {
  profiles: [],
  draft: {},
  loading: false,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    updateDraft(state, action: PayloadAction<Partial<Profile>>) {
      state.draft = {
        ...state.draft,
        ...action.payload,
      };
    },

    resetDraft(state) {
      state.draft = {};
    },

    addProfile(state, action: PayloadAction<Profile>) {
      state.profiles.push(action.payload);
    },

    deleteProfile(state, action: PayloadAction<string>) {
      state.profiles = state.profiles.filter(
        item => item.id !== action.payload
      );
    },

    startLoading(state) {
      state.loading = true;
    },

    stopLoading(state) {
      state.loading = false;
    },
  },
});

export const {
  updateDraft,
  resetDraft,
  addProfile,
  deleteProfile,
  startLoading,
  stopLoading,
} = profileSlice.actions;

export default profileSlice.reducer;

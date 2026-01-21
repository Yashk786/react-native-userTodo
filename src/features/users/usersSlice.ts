import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchUsers } from '../../services/api';
import { User } from '../../types/user';
import { USERS_PER_PAGE } from '../../utils/constants';

interface UsersState {
  users: User[];
  page: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
}

const initialState: UsersState = {
  users: [],
  page: 1,
  loading: false,
  error: null,
  hasMore: true,
};

export const fetchUsersAsync = createAsyncThunk(
  'users/fetchUsers',
  async (page: number) => {
    const users = await fetchUsers(page, USERS_PER_PAGE);
    const hasMore = users.length === USERS_PER_PAGE;
    return { users, page, hasMore };
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    resetUsers: (state) => {
      state.users = [];
      state.page = 1;
      state.error = null;
      state.hasMore = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsersAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsersAsync.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.page === 1) {
          state.users = action.payload.users;
        } else {
          state.users = [...state.users, ...action.payload.users];
        }
        state.page = action.payload.page;
        state.hasMore = action.payload.hasMore;
      })
      .addCase(fetchUsersAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch users';
      });
  },
});

export const { resetUsers } = usersSlice.actions;
export default usersSlice.reducer;


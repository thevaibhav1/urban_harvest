import { createSlice } from '@reduxjs/toolkit';
import { mockDashboardData } from '../../utils/mockData';

const initialState = {
  stats: mockDashboardData.stats,
  recentOrders: mockDashboardData.recentOrders,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {}
});

export default dashboardSlice.reducer;

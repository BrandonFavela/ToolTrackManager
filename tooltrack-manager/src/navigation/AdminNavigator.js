import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardScreen from '../screens/admin/DashboardScreen';
import ToolsScreen from '../screens/admin/ToolsScreen';
import LoansScreen from '../screens/admin/LoansScreen';
import UsersScreen from '../screens/admin/UsersScreen';
import AlertsScreen from '../screens/admin/AlertsScreen';
import ReportsScreen from '../screens/admin/ReportsScreen';
import SettingsScreen from '../screens/admin/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function AdminNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Tools" component={ToolsScreen} />
      <Stack.Screen name="Loans" component={LoansScreen} />
      <Stack.Screen name="Users" component={UsersScreen} />
      <Stack.Screen name="Alerts" component={AlertsScreen} />
      <Stack.Screen name="Reports" component={ReportsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
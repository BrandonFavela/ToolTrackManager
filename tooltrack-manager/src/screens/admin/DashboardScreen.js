import { View, Text, StyleSheet } from 'react-native';
import AdminLayout from '../../layouts/AdminLayout';
import { COLORS } from '../../theme/colors';

export default function DashboardScreen() {
  return (
    <AdminLayout>
      <View style={styles.card}>
        <Text style={styles.title}>Dashboard</Text>
      </View>
    </AdminLayout>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: 28,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4,
    width: 420
  },

  title: {
    fontSize: 16,
    color: COLORS.textPrimary
  }
});
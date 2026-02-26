import { View, Text, StyleSheet } from 'react-native';
import AdminLayout from '../../layouts/AdminLayout';
import { COLORS } from '../../theme/colors';

export default function AlertsScreen() {
  return (
    <AdminLayout>
      <View style={styles.card}>
        <Text style={styles.title}>Alertas del Sistema</Text>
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
    borderColor: COLORS.border
  },

  title: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontWeight: '600'
  }
});
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function Topbar() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Panel Administrativo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: COLORS.sidebarBg,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    paddingHorizontal: 30
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary
  }
});
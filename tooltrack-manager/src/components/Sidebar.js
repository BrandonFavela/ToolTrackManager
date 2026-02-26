import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../theme/colors';

const menuItems = [
  { label: 'Dashboard', route: 'Dashboard' },
  { label: 'Herramientas', route: 'Tools' },
  { label: 'Préstamos', route: 'Loans' },
  { label: 'Usuarios', route: 'Users' },
  { label: 'Alertas', route: 'Alerts' },
  { label: 'Reportes', route: 'Reports' },
];

export default function Sidebar() {
  const navigation = useNavigation();

  return (
    <View style={styles.sidebar}>
      <Text style={styles.logo}>ToolTrack</Text>

      {menuItems.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.menuItem}
          onPress={() => navigation.navigate(item.route)}
        >
          <Text style={styles.menuText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    width: 240,
    backgroundColor: COLORS.sidebarBg,
    borderRightWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 40,
    paddingHorizontal: 18
  },

  logo: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 35
  },

  menuItem: {
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 8
  },

  menuText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontWeight: '500'
  }
});
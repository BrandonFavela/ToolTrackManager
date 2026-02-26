import { StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.background
  },

  main: {
    flex: 1
  },

  content: {
    flex: 1,
    padding: 30,
    backgroundColor: COLORS.surface
  },

  workspace: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 30
  }
});
import { View } from 'react-native';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { styles } from '../styles/AdminLayoutStyles';

export default function AdminLayout({ children }) {
  return (
    <View style={styles.container}>
      <Sidebar />

      <View style={styles.main}>
        <Topbar />

        <View style={styles.content}>
          <View style={styles.workspace}>
            {children}
          </View>
        </View>
      </View>
    </View>
  );
}
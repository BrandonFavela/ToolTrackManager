import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { styles } from '../styles/LoginStyles';
import { COLORS } from '../theme/colors';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>ToolTrack Manager</Text>

        <TextInput
          placeholder="Correo electrónico"
          placeholderTextColor={COLORS.placeholder}
          style={styles.input}
        />

        <TextInput
          placeholder="Contraseña"
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Admin')}
        >
          <Text style={styles.buttonText}>Iniciar Sesión</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}
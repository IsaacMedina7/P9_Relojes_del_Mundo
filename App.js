import { StyleSheet, Text, View, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from "@expo/vector-icons";

import icon from './assets/flag_brasil.png';
import icon2 from './assets/flag_croacia.png';
import icon3 from './assets/flag_senegal.png';
import icon4 from './assets/flag_corea_sur.png';
import icon5 from './assets/flag_australia.png';
import icon6 from './assets/flag_grecia.png';

const App = () => {

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>

      <View style={styles.headerContainer}>
        <Text style={styles.textTitle}> Zonas horarias</Text>
      </View>

      <View style={styles.zonasAmericaEuropa}>

        <View style={styles.paisContainer}>
          <Image source={icon} style={styles.flagIcon} />
          <Text style={styles.textTitlePaises}> São Paulo, Brasil</Text>
          <Ionicons name="time-outline" size={24} color="black" />
          <Text style={styles.clock}>{time.toLocaleTimeString('es-MX', { timeZone: 'America/Sao_Paulo' })}</Text>
        </View>

        <View style={styles.paisContainer}>
          <Image source={icon2} style={styles.flagIcon} />
          <Text style={styles.textTitlePaises}> Zagreb, Croacia</Text>
          <Ionicons name="time-outline" size={24} color="black" />
          <Text style={styles.clock}>{time.toLocaleTimeString('es-MX', { timeZone: 'Europe/Zagreb' })}</Text>
        </View>

      </View>

      <View style={styles.zonasAfricaAsia}>

        <View style={styles.paisContainer}>
          <Image source={icon3} style={styles.flagIcon} />
          <Text style={styles.textTitlePaises}> Dakar, Senegal</Text>
          <Ionicons name="time-outline" size={24} color="black" />
          <Text style={styles.clock}>{time.toLocaleTimeString('es-MX', { timeZone: 'Africa/Dakar' })}</Text>
        </View>

        <View style={styles.paisContainer}>
          <Image source={icon4} style={styles.flagIcon} />
          <Text style={styles.textTitlePaises}> Seul, Corea del Sur</Text>
          <Ionicons name="time-outline" size={24} color="black" />
          <Text style={styles.clock}>{time.toLocaleTimeString('es-MX', { timeZone: 'Asia/Seoul' })}</Text>
        </View>

      </View>

      <View style={styles.zonasOceaniaEuropa}>

        <View style={styles.paisContainer}>
          <Image source={icon5} style={styles.flagIcon} />
          <Text style={styles.textTitlePaises}> Sydney, Australia</Text>
          <Ionicons name="time-outline" size={24} color="black" />
          <Text style={styles.clock}>{time.toLocaleTimeString('es-MX', { timeZone: 'Australia/Sydney' })}</Text>
        </View>

        <View style={styles.paisContainer}>
          <Image source={icon6} style={styles.flagIcon} />
          <Text style={styles.textTitlePaises}> Atenas, Grecia </Text>
          <Ionicons name="time-outline" size={24} color="black" />
          <Text style={styles.clock}>{time.toLocaleTimeString('es-MX', { timeZone: 'Europe/Athens' })}</Text>
        </View>
      </View>

    </View >
  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#74D6F7',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 120,
    gap: 50,
  },
  headerContainer: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFE980',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 60,
  },
  textTitle: {
    color: 'black',
    fontSize: 25,
    fontWeight: 'bold',
  },
  clock: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  zonasAmericaEuropa: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 25,
  },
  zonasAfricaAsia: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 20,
  },
  paisContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zonasOceaniaEuropa: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 25,
  },
  flagIcon: {
    width: 150,
    height: 105,
  },
  textTitlePaises: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

import React, { useEffect, useState } from "react";
import { View, StyleSheet, Button, Alert } from "react-native";
import MapView, { Marker } from "expo-maps";
import * as Location from "expo-location";

export default function App() {
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission Denied", "Location permission is required!");
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    })();
  }, []);

  const handleSOS = () => {
    Alert.alert("🚨 SOS Alert", "Your location has been shared with authorities!");
    // yaha baad me API se police ko bhej sakte ho
  };

  return (
    <View style={styles.container}>
      {location && (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title="You are here"
            description="Current Location"
          />
        </MapView>
      )}
      <View style={styles.buttonContainer}>
        <Button title="🚨 SOS" color="red" onPress={handleSOS} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
  },
});

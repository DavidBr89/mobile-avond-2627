import { View, Text } from "react-native";
import React, { useEffect } from "react";

import MapView, { Marker } from "react-native-maps";

import { useForegroundPermissions } from "expo-location";

const MapScreen = () => {
  const [status, requestPermission] = useForegroundPermissions();

  useEffect(() => {
    if (status?.canAskAgain) {
      requestPermission();
    }
  }, [status]);

  return (
    <MapView style={{ flex: 1 }} showsUserLocation>
      <Marker coordinate={{ latitude: 51.042064, longitude: 3.715263 }} />
    </MapView>
  );
};

export default MapScreen;

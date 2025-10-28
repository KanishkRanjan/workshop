import React, { useEffect, useState } from "react";
import { View, StyleSheet, Share } from "react-native";
import { Card, List, IconButton, Text, Snackbar } from "react-native-paper";
import { loadPins, savePins } from "../storage";
export default function PinsScreen() {
  const [pins, setPins] = useState([]);
  const [snack, setSnack] = useState("");
  useEffect(() => {
    // TODO(5): Load saved pins into state on mount
    const load = async () => {
      try {
        const saved = await loadPins();
        setPins(saved || []);
      } catch (e) {
        setSnack("Failed to load pins");
      }
    };
    load();
  }, []);
  const remove = async (id) => {
    // TODO(6): Delete pin by id and persist via savePins(next)
    try {
      const next = pins.filter((p) => p.id !== id);
      await savePins(next);
      setPins(next);
      setSnack("Pin deleted");
    } catch (e) {
      setSnack("Failed to delete pin");
    }
  };
  const sharePin = async (p) => {
    // TODO(7): Share pin location nicely (include timestamp if you like)
    try {
      const when = new Date(p.ts).toLocaleString();
      const message = `Pin: ${p.lat.toFixed(6)},${p.lon.toFixed(6)} ᐧ heading ${
        p.heading
      }°`;
      await Share.share({ title: "Trail Compass Pin", message });
      setSnack("Shared pin");
    } catch (e) {
      setSnack("Failed to share pin");
    }
  };
  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title title="Saved Pins" />
        <Card.Content>
          {pins.length === 0 ? (
            <Text>No pins yet. Drop one from Compass.</Text>
          ) : (
            <List.Section>
              {pins.map((p) => (
                <List.Item
                  key={p.id}
                  title={`${p.lat.toFixed(6)}, ${p.lon.toFixed(6)}`}
                  description={new Date(p.ts).toLocaleString()}
                  left={(props) => <List.Icon {...props} icon="map-marker" />}
                  right={() => (
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <IconButton
                        icon="share-variant"
                        onPress={() => sharePin(p)}
                      />
                      <IconButton icon="delete" onPress={() => remove(p.id)} />
                    </View>
                  )}
                />
              ))}
            </List.Section>
          )}
        </Card.Content>
      </Card>
      <Snackbar
        visible={!!snack}
        onDismiss={() => setSnack("")}
        duration={1200}
      >
        {snack}
      </Snackbar>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { borderRadius: 16 },
});

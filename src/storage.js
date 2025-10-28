import AsyncStorage from "@react-native-async-storage/async-storage";
const KEY = "TRAIL_COMPASS_PINS_V1";

// TODO: Load the saved pins
export async function loadPins() {
  try {
    const json = await AsyncStorage.getItem(KEY);
    const pins = JSON.parse(json);
    if(!pins) return [];
    return pins;
  } catch (erorr) {}
    return [];

}

// TODO: Save the pins locally
export async function savePins(pins) {
  try {
    const json = JSON.stringify(pins || []);
    console.log(json)
    await AsyncStorage.setItem(KEY, json);
  } catch (error) {
  }
}
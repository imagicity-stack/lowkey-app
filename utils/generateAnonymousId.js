import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'anonymousId';

const generateUUID = () => {
  const hex = [...Array(256).keys()].map((i) => (i + 0x100).toString(16).substring(1));
  const rands = new Uint8Array(16);
  for (let i = 0; i < 16; i += 1) {
    rands[i] = Math.floor(Math.random() * 256);
  }
  rands[6] = (rands[6] & 0x0f) | 0x40;
  rands[8] = (rands[8] & 0x3f) | 0x80;
  return (
    hex[rands[0]] +
    hex[rands[1]] +
    hex[rands[2]] +
    hex[rands[3]] +
    '-' +
    hex[rands[4]] +
    hex[rands[5]] +
    '-' +
    hex[rands[6]] +
    hex[rands[7]] +
    '-' +
    hex[rands[8]] +
    hex[rands[9]] +
    '-' +
    hex[rands[10]] +
    hex[rands[11]] +
    hex[rands[12]] +
    hex[rands[13]] +
    hex[rands[14]] +
    hex[rands[15]]
  );
};

export const getAnonymousId = async () => {
  let id = await AsyncStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = generateUUID();
    await AsyncStorage.setItem(STORAGE_KEY, id);
  }
  return id;
};

export const resetAnonymousId = async () => {
  const newId = generateUUID();
  await AsyncStorage.setItem(STORAGE_KEY, newId);
  return newId;
};

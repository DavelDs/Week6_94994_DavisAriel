import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomTextInput from "./CustomTextInput";
import NIMInput from "./NIMInput";

export default function Index() {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const handleChangeName = (value: string) => {
    setName(value);
  };

  const handleChangeNIM = (value: string) => {
    setNim(value);
  };

  return (
    <View style={styles.container}>
      <Text>
        {name} - {nim}
      </Text>

      <CustomTextInput input={name} onChange={handleChangeName} />

      <NIMInput input={nim} onChange={handleChangeNIM} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 8,
  },
});

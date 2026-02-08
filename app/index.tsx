import { View, Text, Alert } from "react-native";
import { useState } from "react";
import CustomInput from "./CustomInput";
import CustomButton from "./CustomBottom";

export default function Index() {
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [pcs, setPcs] = useState<string>("");

  const handleSubmit = () => {
    Alert.alert(
      "ข้อมูลสินค้า",
      `ชื่อสินค้า: ${name}\nราคา: ${price}\nจำนวน: ${pcs}`
    );
  };

  return (
    <View className="flex-1 bg-white px-6 pt-6">
      <Text className="text-base font-semibold mb-4">
        กรอกข้อมูลสินค้า
      </Text>

      <CustomInput
        label="ชื่อสินค้า"
        value={name}
        onChangeText={setName}
        placeholder="กรอกชื่อสินค้า"
      />

      <CustomInput
        label="ราคา"
        value={price}
        onChangeText={setPrice}
        placeholder="กรอกราคา"
      />

      <CustomInput
        label="จำนวน"
        value={pcs}
        onChangeText={setPcs}
        placeholder="กรอกจำนวน"
      />

      <CustomButton
        title="ยืนยัน"
        onPress={handleSubmit}
      />
    </View>
  );
}

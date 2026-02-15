import { View, Text, TextInput } from "react-native";

type CustomInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export default function CustomInput({
  label,
  value,
  onChangeText,
  placeholder,
}: CustomInputProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm text-black mb-1">
        {label}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        className="
          w-full
          border
          border-black
          rounded-md
          px-3
          py-2
          text-sm
          bg-white
        "
      />
    </View>
  );
}

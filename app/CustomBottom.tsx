import { Pressable, Text } from "react-native";

type CustomButtonProps = {
  title: string;
  onPress: () => void;
};

export default function CustomButton({
  title,
  onPress,
}: CustomButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="mt-4 self-start rounded-md bg-blue-600 px-5 py-2"
    >
      <Text className="text-white text-sm font-medium">
        {title}
      </Text>
    </Pressable>
  );
}

import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href={"/Onboarding"}
        className="mt-4 bg-accent text-white p-2 rounded-2xl"
      >
        Go to Onboarding
      </Link>
      <Link
        href={"/signin"}
        className="mt-4 bg-accent text-white p-2 rounded-2xl"
      >
        Sign in
      </Link>
      <Link
        href={"/signup"}
        className="mt-4 bg-accent text-white p-2 rounded-2xl"
      >
        Sign up
      </Link>
      <Link
        href={"/subscription/2"}
        className="mt-4 bg-accent text-white p-2 rounded-2xl"
      >
        Subscription details
      </Link>
      <Link
      href={{
        pathname:"/subscription/[id]",
        params:{id:"claude"}
      }}
        className="mt-4 bg-accent text-white p-2 rounded-2xl"
      >
        Subscripton details 2
      </Link>
    </View>
  );
}

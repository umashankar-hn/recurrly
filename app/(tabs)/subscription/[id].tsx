import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubcriptionDetails = () => {
  let { id } = useLocalSearchParams();
  return (
    <View>
      <Text> SubcriptionDetails: {id}</Text>
      <Link href="/">Go back</Link>
    </View>
  );
};

export default SubcriptionDetails;

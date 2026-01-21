import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.bgContainer}>
        <View>
            <Text>exercises</Text>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    bgContainer:{
        backgroundColor:"gray",
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    }
})
import { Text, View, StyleSheet } from "react-native";
import { useState, ReactNode } from "react";

export default function Index() {

  // 1- Counter (number)
  const [count, setCount ] = useState(0)

  // Toggle (boolean) 
  const [dark, setDark]=useState(false)


  const bg = dark ? "#0F172A" : "#F8FAFC"
  const cardBg = dark ? "#1E293B" : "#FFFFFF"
  
  return (
    <View style={{backgroundColor:bg}}>
      <View style={styles.container}>

      </View>
   </View>
  );
}
const styles =StyleSheet.create({
  container: {padding:16, paddingBottom:32}
})
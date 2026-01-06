import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function App() {

    const router = useRouter()

  return (
    <View style={{gap:5,padding:60,display:'flex',height:'100%',width:'100%',justifyContent:'center',backgroundColor:"pink"}}>
      <View style={{height:"40%",width:'96%',justifyContent:"center",alignItems:"center",gap:20,backgroundColor:'white',borderRadius:10}}>
        <Text style={{fontSize:30}}>หน้าหลัก</Text>
     
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")}/>

      <Button title='หน้าคำนวณหาค่ากิโลกรัมเป็นปอนด์' onPress={() => router.navigate("/Cal2")}/>
         </View>
    </View>
 

  )
} 
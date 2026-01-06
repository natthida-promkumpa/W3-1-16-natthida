import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import {useState} from 'react'

export default function cal() {
    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)
    
    function CalArea(){
        var result = side * side
        setArea(result)
    }

  return (
    <SafeAreaView style={{gap:10,justifyContent:"center",flex:1}}>
        <View style={{alignItems:"center"}}>
          <Text>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
          <Text>ขนาดของด้าน : {side}, พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
        </View>

        <View style={{gap:5,padding:5}}>
      <TextInput 
        style={{borderWidth : 2}} 
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))}
      />
      <Button color={"green"} title='คำนวณ' onPress={() => CalArea()}/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>

      </View>
    </SafeAreaView>
  )
}
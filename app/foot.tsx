import { useState } from "react";
import { Button, StyleSheet, Text, TextInput , View} from "react-native";
import { router, useRouter } from "expo-router";

export default function meter(){
    const [meter, setMeter] = useState(0)
    const [area, setArea] = useState(0)

    function selfoot(){
        let result = meter / 0.3048
        setArea(result)
    }

    return(
        <View style={style.container}>
            <Text style={style.title}>Meter to Foot</Text>

            <Text> Meter {meter} Foot {area}</Text>

            <TextInput 
                style={style.textin}
                placeholder="Meter"
                value={meter.toString()}
                onChangeText={(m) => setMeter(Number(m))}
            />


            <Button  title="คำนวณ" onPress={() => selfoot()}/>
                <Button title="ไปหน้า 2" onPress={() => router.navigate('/square')} />
                    <Button title="Back to home" onPress={() => router.navigate('/')}/>
                    
        </View>

        
    )
}
const style = StyleSheet.create({
    container:{
        flex: 1 ,
        backgroundColor:"pink",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    title:{
        textAlign:'center',
        fontSize:30,
        fontWeight:"600"
    },
    textin:{
        borderWidth: 1,
        width: "80%",
        borderColor:"white"
    }
})

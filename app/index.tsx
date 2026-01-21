import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.bgContainerPai}>

        <View>
            <Text style={styles.txtLogo}>Is cool</Text>
        </View>

        <View style={styles.bgContainer}>
            <View style={styles.loginView}>

                <Text>Insira seus dados para fazer login</Text>

                <View style={{gap:5}}>
                    <Text style={{fontWeight:"bold"}}>Login</Text>
                    <TextInput style={styles.tiContainer} placeholder="Insira seu login"/>
                </View>

                <View style={{gap:5}}>
                    <Text style={{fontWeight:"bold"}}>Senha</Text>
                    <TextInput style={styles.tiContainer} placeholder="Insira sua senha" secureTextEntry={true}/>
                </View>

                <TouchableOpacity style={styles.pressableButton}>
                    <Text style={{fontWeight:"bold"}}>Entrar</Text>
                </TouchableOpacity>

            </View>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

    bgContainerPai:{
        flex:1,
        flexDirection:"column",
        backgroundColor:"white",
        alignItems:"center"
    },
    txtLogo:{
        fontSize:24
    },
    bgContainer:{
        backgroundColor:"white",
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        
    },
    loginView:{
        justifyContent:"center",
        alignItems:"center",
        width:300,
        height:250,
        borderWidth:1,
        borderRadius:10,
        borderColor:"gray",
        gap:10
    },
    tiContainer:{
        backgroundColor:"white",
        borderWidth:1,
        borderColor:"gray",
        borderRadius:10,
        width:250
    },
    pressableButton:{
        justifyContent:"center",
        alignItems:"center",
        width:250,
        height:30,
        backgroundColor:"white",
        borderColor:"black",
        borderWidth:1,
        borderRadius:10
    }
})
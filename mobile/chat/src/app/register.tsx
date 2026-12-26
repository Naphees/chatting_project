import { Link } from "expo-router";
import { Button, Text, TextInput, View } from "react-native";
import { useState } from "react";
export default function RegisterScreen(){
    // form handle state

    // message state
    return(
        <View>
            <View>
                <Text> Chatting App</Text>
                <Text>Start Your Journey</Text>
            </View>
            <View>
                <TextInput placeholder="UserName..."   />
                <Text>User Message</Text>
            </View>
            <View>
                <TextInput placeholder="Password..." secureTextEntry />
                <Text>Password message</Text>
            </View>
            <View>
                <TextInput placeholder="Mobile..." keyboardType="phone-pad" />
                <Text>Mobile Message</Text>
            </View>
            <View>
                <TextInput placeholder="Email..." keyboardType="email-address" />
                <Text>Email Message</Text>
            </View>
            <View>
                <Button title="Register"  />
                <Link href={"/"} >Login</Link>
            </View>
        </View>
    )
}
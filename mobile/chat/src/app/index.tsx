import { Link } from "expo-router";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import api from "../services/api";
export default function LoginScreen(){

  // form handle state
  const [formData,setFormData] = useState({
    email:"",
    password:""
  });

  // message state
  const [message,setMessage] = useState({
    emailMessage:'',
    passwordMessage:"",
    serverMessage:""
  });

  // handle input
  const  inputHandle = (name:string,value:string)=>{
        setFormData(prev =>({
          ...prev,
         [name]:value
        }))
  }

  // send data to server
  async function HandleLogin(){

    // input validation
    // password validation
    if(!formData.password.trim()){
        setMessage(prev =>({
          ...prev,
          passwordMessage:`Password is required!`
    }));
    return;
    }
    if(formData.password.length < 6){
      setMessage(prev =>({
        ...prev,
        passwordMessage:"Password must be 6 characters!"
      }));
      return;
    }

    // email validation
     const emailRegx = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/;
    if(!formData.email.trim()){
      setMessage(prev =>({
        ...prev,
        emailMessage:"Email is required!"
      }));
      return;
    } else if(!emailRegx.test(formData.email.trim())){
      setMessage(prev =>({
        ...prev,
        emailMessage:'Enter a valid email!'
      }));
      return;
    }
    // email  format validation
  
    try{
          const res = await api.post("/api/auth/login",formData);
          console.log(res.data);
    }catch(err){
        console.log(err);
    }
  }

  return(
    <View>
        <View>
           <Text>Chatting App</Text>
           <Text>Enter Your Credentials </Text>
        </View>
        <View>
             <TextInput value={formData.email} onChangeText={(value)=>inputHandle("email",value)} placeholder="Enter Email..." />
             {message.emailMessage&& <Text>{message.emailMessage}</Text>}
        </View>
        <View>
            <TextInput value={formData.password} onChangeText={(value)=>inputHandle("password",value)} placeholder="Enter Password..." secureTextEntry />
            {message.passwordMessage&&<Text>{message.passwordMessage}</Text>}
        </View>
        <View>
            <Button title="Login" onPress={HandleLogin} />
             <Link href={"/register"}> Register</Link>
        </View>

        
       
        
    </View>
  )
}
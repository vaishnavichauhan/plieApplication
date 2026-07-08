import { View, Text, Pressable,TouchableOpacity, Image, Keyboard } from 'react-native'
import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './LoginScreenStyles'
import { colors } from '../../../styles/variables'
import Button from '../../../components/Button/Button'
import TextInputs from '../../../components/TextInputs/TextInputs'
import { images } from '../../../assets'
import { useAuth } from '../../../utils/contexts/authContext'
// import { AuthContext } from '../../../utils/contexts/authContext'


const LoginScreen = ({}: any) => {
  //  const [loginloading, setloginloading] = useState(false);
  // const {otpVerified}: any = React.useContext(AuthContext);
   const input1 = useRef<any>(null);
  interface loginUserProp {
    emailRequiredError?: boolean;
    emailRegexError?: boolean;
    passRequiredError?: boolean;
       email?: string;
        password?: string;
    passRegexError?: boolean;
  }
   const [userDetails, setUserDetails] = useState<loginUserProp>({
    email: '',
    password: '',
  });
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [isPassFocus, setPassFocus] = useState<boolean>(false);
    const [iconTab, setIconTab] = useState<boolean>(true);
  
   const [requiredFields, setRequiredFields] = useState<loginUserProp>({
    emailRequiredError: false,
    emailRegexError: false,
    passRequiredError: false,
    passRegexError: false,
  });
  const { login} = useAuth() as any;

  const submit = async() => {
    try {
      console.log("Login attempt with:");
      await login("testpracticaluser001@mailinator.com", "Test@123");
    } catch (error) {
      console.error("Login failed:", error);
    }
  }
  return (
    
       <SafeAreaView style={styles.mainConatiner}>
        <View style={styles.container}>
           <View style={styles.logoConatiner}>
            <Text style={styles.logoTitle}>Plie</Text>
          </View>
          
          
          {/* mainSection */}
          <View style={styles.mainSection}>
            <Text style={styles.inputTitle}>Email</Text>
            <TextInputs
              KeyboardType="default"
              placeholder={'email@email.com'}
              onFocus={() => setIsFocus(true)}
              isFocus={isFocus}
              onBlur={() => setIsFocus(false)}
              value={userDetails.email}
              onChangeText={(value: string) => {
                if (value) {
                  setRequiredFields({
                    ...requiredFields,
                    emailRequiredError: false,
                    emailRegexError: false,
                  });
                }
                setUserDetails({
                  ...userDetails,
                  email: value.replace(/\s/g, ''),
                });
              }}
              onSubmitEditing={() => {
                input1.current.focus();
              }}
            />

            {/* password input */}
             <Text style={styles.inputTitle}>Password</Text>
            <TextInputs
              ref={input1}
              KeyboardType="default"
              isPass={true}
              placeholder={'password'}
              onFocus={() => setPassFocus(true)}
              isFocus={isPassFocus}
              onBlur={() => setPassFocus(false)}
              value={userDetails.password}
              secureTextEntry={iconTab}
              isPassIcon={iconTab}
              onChangeText={(value: any) => {
                if (value) {
                  setRequiredFields({
                    ...requiredFields,
                    passRequiredError: false,
                    passRegexError: false,
                  });
                }
                setUserDetails({
                  ...userDetails,
                  password: value.replace(/\s/g, ''),
                });
              }}
              onSubmitEditing={() => Keyboard.dismiss()}
              iconPress={() => setIconTab(!iconTab)}
            />
              
           
         <Pressable onPress={() => {}}>
           <Text style={styles.forgotText}>Forgot Password?</Text>
         </Pressable>

         <Button
           
            name={'Sign In'}
            color={colors.green}
            buttonTextColor={colors.white}
           onPress={() => submit()}
         />
 <View style={styles.row}>
  <Text style={styles.signTitle}>
    Not a member?
       
  </Text>
    <Pressable onPress={() => {}}>
    <Text style={styles.signsubTitle}>Sign Up Here</Text>
    </Pressable>

    
  
 </View>
 <View style={styles.row1}>
     <View style={styles.line} />
  
   
      <Text style={styles.opTitle}> or Sign In With: </Text>
      <View style={styles.line} />
    </View>

{/* footer */}
<View style={styles.footer}>
<View style={styles.row2}> 
  <TouchableOpacity>
  <Image
              source={images.socialGoogle}
                style={styles.soicialIcon}
                resizeMode="contain"
              />
</TouchableOpacity>
<TouchableOpacity>
  <Image
                source={images.socialApple}
                style={styles.soicialIcon}
                resizeMode="contain"
              />
</TouchableOpacity>
<TouchableOpacity>
  <Image
               source={images.socialFacebook}
                style={styles.soicialIcon}
                resizeMode="contain"
              />
</TouchableOpacity>
</View>
</View>
<Pressable onPress={()=>{}}>
<Text style={styles.footerText}> Enter as Guest</Text>
</Pressable>



          </View>
          {/* <Pressable onPress={() => abc()}>
              <Text style={{fontSize:30, alignItems:'center'}}>
               Signup
              </Text>
            </Pressable> */}
        </View>
       </SafeAreaView>
              
  )
}

export default LoginScreen
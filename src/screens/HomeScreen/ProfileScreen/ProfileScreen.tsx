import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header/Header'

import Button from '../../../components/Button/Button'
import { colors, responsiveWidth } from '../../../styles/variables'
import { useAuth } from '../../../utils/contexts/authContext'
// import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = () => {
  const { logout } = useAuth() as any;
  const submit = async() => {
    try {
      console.log("hh");
      
      await logout()
    } catch (error) {
      console.error("Login failed:", error);
    }
  }
  return (
       <SafeAreaView style={{flex:1}}>
          <Header title={'User'}/>
          <View style={{flex:1,paddingHorizontal:responsiveWidth(5)}}>
             <Button
            name={'Sign Out'}
            color={colors.green}
            buttonTextColor={colors.white}
           onPress={() => submit()}
         />
          </View>
   </SafeAreaView>
  )
}

export default ProfileScreen
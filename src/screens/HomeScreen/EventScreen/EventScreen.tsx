import { Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header/Header'
import { styles } from './EventScreenStyles'

const EventScreen = () => {
  return (
    <SafeAreaView style={{flex:1}}>
       
          <Header title={'User'} subTitle={'List Events'}/>
          <View style={{justifyContent:'center',flex:1}}>
            <Text style={styles.title}>Event</Text>
          </View>
   </SafeAreaView>
  )
}

export default EventScreen
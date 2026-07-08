import { View, Text } from 'react-native'
import React from 'react'
import { styles } from './HeaderStyles'

const Header = ({title,subTitle}:any) => {
  return (
     <View style={styles.container}>
            <Text style={styles.headerTitle}>Hello {title}</Text>
            <Text style={styles.headerSubTitle}>{subTitle}</Text>
          </View>
  )
}

export default Header
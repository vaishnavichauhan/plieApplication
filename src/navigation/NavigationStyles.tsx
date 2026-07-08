import {StyleSheet} from 'react-native';
import {responsiveHeight,} from '../styles/variables';

const styles = StyleSheet.create({
  tabStyles:{
    // height:responsiveHeight(10),
    // width:responsiveWidth(13),
    alignItems:"center",
    justifyContent:'center',

  },
  icon: {
    height: responsiveHeight(3),
    width: responsiveHeight(3)
  },
});


export {styles};

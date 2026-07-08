import { StyleSheet, } from 'react-native'

import { borderRadius, colors, fontFamily, fontSize, responsiveHeight, responsiveWidth } from '../../../styles/variables'



const styles = StyleSheet.create({
    mainConatiner: {
    flex: 1,
    // backgroundColor: colors.white,
  },
  // container: {
  //   // flex: 1,
  //   backgroundColor: colors.white,
  //   paddingHorizontal:responsiveWidth(5),
  //   height:responsiveHeight(10),
  //   shadowColor: colors.gray,
  //   shadowOffset: { width: 0, height: 4 },
  //   shadowOpacity: 0.2,
  //   shadowRadius: borderRadius.otpRadius,
  //   elevation:4,
  //   paddingTop:responsiveHeight(2),
  //   marginBottom:responsiveHeight(3)
    
  // }, 

  // headerTitle:{
  //   fontFamily:fontFamily.bold,
  //   fontSize:fontSize.extraLarge0,
  //   color:colors.black

  // },
  // headerSubTitle:{
  //    fontFamily:fontFamily.regular,
  //   fontSize:fontSize.normal,
  //   color:colors.gray

  // },
  flatContainer:{
   
    marginHorizontal:responsiveWidth(2),
    backgroundColor:colors.white,
    marginBottom:responsiveHeight(2),shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: borderRadius.otpRadius,
    elevation:4,
    flexDirection:'row',
    justifyContent:'space-between',
    padding:responsiveWidth(2)



  },
  arrowIcon:{
  height:responsiveHeight(3),
  width:responsiveHeight(3)
 },
 shareIcon:{
marginRight:responsiveWidth(2),
 height:responsiveHeight(3),
  width:responsiveHeight(3)
 },
 leftimgIcon:{
     height:responsiveHeight(10),
  width:responsiveHeight(10) 
 },
 row:{
    flexDirection:'row',
 },
 colss2:{
marginLeft:responsiveWidth(2)
 },
 row1:{
    flexDirection:'row',
    justifyContent:'space-between'
 },
 cols:{
    alignItems:'flex-end',
    justifyContent:'space-between'
 },
 title:{
  fontFamily:fontFamily.bold,
  fontSize:fontSize.normal,
  color:colors.black
 },
 subTitle:{
fontFamily:fontFamily.regular,
  fontSize:fontSize.extraSmall,
  color:colors.green,
  marginTop:responsiveWidth(2)
 },
 counTitle:{
fontFamily:fontFamily.regular,
  fontSize:fontSize.extraSmall,
  color:colors.gray
 }
})
export {styles}
import {StyleSheet} from 'react-native';
import {
  colors,
  fontFamily,
  fontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../../styles/variables';

const styles = StyleSheet.create({
  mainConatiner: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: colors.white,
    
  },
  logoConatiner:{
    backgroundColor: colors.lightGray,
    height: responsiveHeight(30),
  
    
  },
  logoTitle:{
    color: colors.black,
    fontSize: fontSize.XXLarge,
    fontFamily: fontFamily.semiBold,
    marginTop: responsiveHeight(5),
    textAlign: 'center',
  },
  mainSection:{
    marginHorizontal: responsiveWidth(5),
    backgroundColor: colors.white,
    flexGrow:1,
    marginTop: responsiveHeight(3),
    
  },
  inputTitle:{
   fontSize: fontSize.normal,
   color: colors.gray,
   fontFamily: fontFamily.regular,
   marginTop:responsiveHeight(1.5)
  },
  forgotText:{
   color: colors.lightGray,
    fontSize: fontSize.regular,
    fontFamily: fontFamily.regular,
     marginTop: responsiveHeight(1),
     alignSelf:'flex-end',
  },
 signTitle:{
   fontSize: fontSize.normal,
   color: colors.black,
   fontFamily: fontFamily.regular,
   
 },
 signsubTitle:{
   fontSize: fontSize.normal,
   color: colors.black,
   fontFamily: fontFamily.regular,
   textDecorationLine: 'underline',
   marginLeft: responsiveWidth(1),
 },
 row:{
  flexDirection: 'row',
  justifyContent: 'flex-end',
 
 },
row1:{
   flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(10),
    marginBottom: responsiveHeight(5),
},
row2:{
  flexDirection:'row',
  justifyContent:'space-between'
},

  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.lightGray2,
  
},
 opTitle:{
   color: colors.lightGray2,
    fontSize: fontSize.regular,
    fontFamily: fontFamily.regular,
    marginHorizontal: responsiveWidth(1),
 },
 soicialIcon:{
  height: responsiveHeight(5),
  width: responsiveHeight(5),
 },
 footer:{
  alignItems:'center'
 },
 footerText:{
  marginTop:responsiveHeight(5),
  color: colors.lightGray,
    fontSize: fontSize.regular,
    fontFamily: fontFamily.regular,
     
     alignSelf:'flex-end',
 },
 

});

export {styles};

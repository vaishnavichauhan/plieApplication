import {Platform, StyleSheet} from 'react-native';
import {
  borderRadius,
  colors,
  fontFamily,
  fontSize,
  responsiveHeight,
  responsiveWidth,
} from '../../styles/variables';

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    marginTop: responsiveHeight(1),
    borderColor: colors.gray,
    flexDirection: 'row',
    borderRadius:borderRadius.otpRadius,
    height: Platform.OS == 'ios' ? responsiveHeight(5) : responsiveHeight(6.5),
    shadowColor: colors.gray,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: borderRadius.otpRadius,
    elevation:4
  },
  inputStyle: {
    backgroundColor: colors.white,
    fontSize: fontSize.small,
    paddingHorizontal: responsiveWidth(3),  
    fontFamily: fontFamily.medium,
    textAlign:'left',
    color:colors.black
  },
  contentStyle: {
    fontFamily: fontFamily.semiBold,
  },
//   labelStyles: {
//     position: 'absolute',
//     backgroundColor: colors.white,
//     left: 22,
//     top: -10,
//     zIndex: 10,
//     paddingHorizontal: responsiveWidth(2),
//     fontSize: fontSize.small,
//     fontFamily: fontFamily.medium,
//     color: colors.outlineBlack,
//   },
  iconConatiner: {
    justifyContent: 'center',
    width:'13%',
    alignItems:"center",
    backgroundColor:colors.white,
    // borderTopRightRadius:borderRadius.otpRadius,
    // borderBottomRightRadius:borderRadius.otpRadius,
    // borderWidth:1
  },
  iconStyle: {
    width: responsiveWidth(7),
    height: responsiveHeight(2.5),
  },
  // 
// flag: {
//   resizeMode: 'cover',
//   maxHeight:
//     Platform.OS == 'ios' ? responsiveHeight(2.5) : responsiveHeight(3.5),
//   maxWidth: responsiveWidth(10),
//   bottom: Platform.OS == 'ios' ? 2.5 : 4,
// },
// box: {
//   fontFamily: fontFamily.medium,
//   fontSize: fontSize.small,
// },
// downArrowIcon:{
  
// },
// downIcon:{
//   height:responsiveHeight(2),
//   width:responsiveWidth(4),
//   bottom: Platform.OS == 'ios' ? 1.5 : 3,
// }
});

export {styles};

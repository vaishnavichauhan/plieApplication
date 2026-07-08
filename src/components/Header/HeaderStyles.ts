import { StyleSheet} from 'react-native'
import { borderRadius, colors, fontFamily, fontSize, responsiveHeight, responsiveWidth } from '../../styles/variables'

const styles = StyleSheet.create({
container: {
    // flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal:responsiveWidth(5),
    height:responsiveHeight(10),
    shadowColor: colors.gray,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: borderRadius.otpRadius,
    elevation:4,
    paddingTop:responsiveHeight(2),
    marginBottom:responsiveHeight(3)
    
  }, 
  headerTitle:{
    fontFamily:fontFamily.bold,
    fontSize:fontSize.extraLarge0,
    color:colors.black

  },
  headerSubTitle:{
     fontFamily:fontFamily.regular,
    fontSize:fontSize.normal,
    color:colors.gray

  },
})
export {styles}
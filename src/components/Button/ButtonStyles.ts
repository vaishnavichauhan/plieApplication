import { Platform, StyleSheet } from 'react-native';
import { borderRadius,
    colors,
    fontFamily,
    fontSize,
    responsiveHeight,} from '../../styles/variables';

const styles = StyleSheet.create({
    btnStyles:{
        width: '30%',
        borderRadius: borderRadius.otpRadius,
        alignSelf: 'flex-end',
        alignItems: 'center',
        justifyContent: 'center',
        height: Platform.OS == 'ios' ? responsiveHeight(5) : responsiveHeight(6),
        backgroundColor: colors.green,
        marginTop: responsiveHeight(3),
        marginBottom: responsiveHeight(2),
    },
    text: {
        fontFamily: fontFamily.semiBold,
        fontSize: fontSize.small,
        color:colors.white,
      },
});

export {styles};

import {View, TextInput, Platform, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from './TextInputStyles';
import {colors, fontFamily} from '../../styles/variables';
import {images} from '../../assets/index';


interface inputProp {
  maxLength?: number;
  placeholder?: string;
  value?: string;
  onChangeText?(value: string ): void;
  KeyboardType?: any;
  onSubmitEditing?: () => void;
  secureTextEntry?: boolean;
  isPass?: boolean;
  isPassIcon?: boolean;
  iconPress?: () => void;
  onFocus?: () => void;
  isFocus?: boolean;
  onBlur?: () => void;
  onKeyPress?: () => void;
  isCalander?:boolean;
  editable?:boolean;
  source?:any;
  margin?:boolean;
  iconDisabled?:boolean;
}

const TextInputs = React.forwardRef((props: inputProp, ref: any) => {

  
//   const renderLabel = () => {
//     if (props.value || props.isFocus) {
//       return <Text style={[styles.labelStyles,
//         props.isFocus && {fontFamily: fontFamily.semiBold}
//       ]}>{props.placeholder}</Text>;
//     }
//     return null;
//   };
  return (
    <View
      style={[
        styles.inputContainer,]}>
      {/* {renderLabel()} */}
      <TextInput
        ref={ref}
        style={[styles.inputStyle, 
        {width:props.isPass? '87%' : '100%'},
        props.isFocus &&{fontFamily: fontFamily.regular}
      ]}
        onFocus={props.onFocus}
        onBlur={props.onBlur}
        keyboardType={props.KeyboardType}
        value={props.value}
        maxLength={props.maxLength}
        secureTextEntry={props.secureTextEntry}
        onChangeText={props.onChangeText}
        placeholder={props.value || props.isFocus ? '' : props.placeholder}
        placeholderTextColor={colors.lightGray}
        onSubmitEditing={props.onSubmitEditing}
        returnKeyType={Platform.OS == 'ios' ? 'done' : 'next'}
        onKeyPress={props.onKeyPress}
        editable={props.editable}
      />
      {props.isPass ? (
        <View style={styles.iconConatiner}>
          <TouchableOpacity onPress={props.iconPress}>
            <Image source={props.isPassIcon ? images.eyeOpen:images.eyeClose} style={styles.iconStyle} 
            resizeMode='contain'/>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
});

export default TextInputs;

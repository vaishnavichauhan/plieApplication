import React from 'react';
import {ActivityIndicator, Text, TouchableOpacity, View} from 'react-native';
import {colors} from '../../styles/variables';
import {styles} from './ButtonStyles';

interface btnProps {
  onPress?: () => void;
  name: string;
  color?: string;
  needLoading?: boolean;
  bottom?: number;
  position?: any;
  buttonTextColor?: string;
  borderWidthColor?: string;
  loaderColor?: string;
  marginBottom?: number;
  marginTop?: number;
  borderWidth?:number,
  borderColor?:string,
  disabled?:boolean;
}

const Button: React.FC<btnProps> = ({
  name,
  onPress,
  needLoading,
loaderColor,
  
  disabled
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.btnStyles,
        
      ]}
      activeOpacity={0.5}
      onPress={onPress}
      disabled={disabled}>
      {needLoading ? (
        <ActivityIndicator
          size="small"
          color={loaderColor ? loaderColor : colors.white}
        />
      ) : (
        <View>
          <Text style={[styles.text,]}>{name}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Button;

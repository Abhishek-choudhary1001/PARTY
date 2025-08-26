import React from 'react';
import { Animated, ViewProps } from 'react-native';
import { View } from 'react-native';

interface AnimatedContainerProps extends ViewProps {
  animatedStyle?: any; // Accepts animated style
  children: React.ReactNode;
  className?: string;
}

export const AnimatedContainer: React.FC<AnimatedContainerProps> = ({
  className,
  style,
  animatedStyle,
  children,
  ...rest
}) => {
  return (
    <View className={className} {...rest}>
      <Animated.View style={[animatedStyle]}>{children}</Animated.View>
    </View>
  );
};

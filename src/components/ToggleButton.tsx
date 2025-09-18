import React, { useState } from 'react';
import { Button, View, Text } from 'react-native';

const ToggleButton = () => {
  const [pressed, setPressed] = useState(false);

  return (
    <View>
      <Text>{pressed ? 'Button Pressed' : 'Press the Button'}</Text>
      <Button
        title="Toggle Text"
        onPress={() => setPressed(!pressed)}
        testID="toggle-button"
      />
    </View>
  );
};

export default ToggleButton;
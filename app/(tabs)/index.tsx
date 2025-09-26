import ImageViewer from '@/components/ImageViewer';
import { Text, View,  StyleSheet } from 'react-native';


const PlaceholderImage = require("../../assets/images/3861dd3d-9f8f-4162-bb66-cd375abdf32b.jpg");

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.imagecontainer}>
        <ImageViewer imgSource={PlaceholderImage}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagecontainer: {
    flex: 1,
  }
});

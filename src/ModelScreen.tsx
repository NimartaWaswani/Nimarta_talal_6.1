import React, { useCallback, useRef, useState } from 'react';
import { Alert, Modal, StyleSheet, Text, Pressable, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';

const ModelScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleSheetChanges = useCallback((index: number) => {
    console.log('BottomSheet index changed:', index);
  }, []);

  return (
    <SafeAreaProvider>
      <BottomSheetModalProvider>
        <SafeAreaView style={styles.container}>
          
          {/* Info Modal */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              Alert.alert('Modal has been closed.');
              setModalVisible(false);
            }}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text style={styles.modalTitle}>Information</Text>
                <Text style={styles.modalText}>This is an informative modal message. You can use it to confirm or show important info.</Text>
                <Pressable
                  style={[styles.button, styles.buttonClose]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.textStyle}>Dismiss</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Pressable
              style={[styles.button, styles.buttonOpen]}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.textStyle}>Open Info Modal</Text>
            </Pressable>

            <Pressable
              style={[styles.button, styles.buttonSheet]}
              onPress={handlePresentModalPress}
            >
              <Text style={styles.textStyle}>Open Bottom Sheet</Text>
            </Pressable>
          </View>

          {/* Bottom Sheet */}
          <BottomSheetModal
            ref={bottomSheetModalRef}
            onChange={handleSheetChanges}
            snapPoints={['30%']}
          >
            <BottomSheetView style={styles.sheetContent}>
              <Text style={styles.sheetTitle}>More Options</Text>
              <Pressable style={[styles.sheetButton, { backgroundColor: '#4CAF50' }]}>
                <Text style={styles.sheetButtonText}>Share</Text>
              </Pressable>
              <Pressable style={[styles.sheetButton, { backgroundColor: '#f44336' }]}>
                <Text style={styles.sheetButtonText}>Delete</Text>
              </Pressable>
            </BottomSheetView>
          </BottomSheetModal>

        </SafeAreaView>
      </BottomSheetModalProvider>
    </SafeAreaProvider>
  );
};

export default ModelScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 25,
    width: '80%',
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  button: {
    borderRadius: 12,
    padding: 12,
    width: '48%',
    alignItems: 'center',
  },
  buttonOpen: {
    backgroundColor: '#2196F3',
  },
  buttonSheet: {
    backgroundColor: '#9C27B0',
  },
  buttonClose: {
    backgroundColor: '#555',
    marginTop: 10,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  sheetContent: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  sheetButton: {
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  sheetButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

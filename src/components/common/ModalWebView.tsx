import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { colors, Custompadding } from '../../stylesheet/styles';
import Modal from 'react-native-modal';

export type ModalWebViewProps = {
  visible: boolean;
  url: string;
  title?: string;
  onClose: () => void;
};

export default function ModalWebView({
  visible,
  url,
  title,
  onClose,
}: ModalWebViewProps) {
  const Content = (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' }}
        onPress={onClose}
        accessibilityRole="button"
      />
      <View
        style={{
          backgroundColor: '#FFF',
          maxHeight: '90%',
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          overflow: 'hidden',
        }}
      >
        <View
          style={[
            Custompadding.paddingLeftRightRegular,
            Custompadding.paddingTopBottomSmall,
            {
              borderBottomWidth: 1,
              borderBottomColor: '#EEF2F6',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            },
          ]}
        >
          <Text style={{ fontWeight: '700', color: colors.textColor, fontSize: 16 }}>
            {title ?? url}
          </Text>
          <Pressable onPress={onClose} accessibilityRole="button">
            <Text style={{ color: colors.primaryColor, fontWeight: '600' }}>
              Close
            </Text>
          </Pressable>
        </View>
        <WebView
          source={{ uri: url }}
          startInLoadingState
          renderLoading={() => (
            <View style={Custompadding.paddingRegular}>
              <ActivityIndicator color={colors.primaryColor} />
            </View>
          )}
        />
      </View>
    </View>
  );

  return (
    <Modal isVisible={visible} onBackdropPress={onClose} style={{ margin: 0 }}>
      {Content}
    </Modal>
  );
}

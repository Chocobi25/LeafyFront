import React from 'react';
import { WebView } from 'react-native-webview';
import { kakaoMap } from '../api/KakaoMap';

export default function MapComponent({ keyword}) {
  return (
    <WebView
      originWhitelist={['*']}
      source={{ html: kakaoMap(encodeURIComponent(keyword)) }}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      allowFileAccess={true}
      allowUniversalAccessFromFileURLs={true}
      startInLoadingState={true}
      mixedContentMode="always"
      style={{ flex: 1, borderRadius: 8, overflow: 'hidden' }}
    />
  );
}
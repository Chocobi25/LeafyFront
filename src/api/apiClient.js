import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://192.168.1.29:8080/api'; 

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 모든 요청에 자동으로 토큰을 붙이는 설정 (로그인 후에만 작동함)
client.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('token'); // 저장된 토큰 꺼내오기
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

export default client;

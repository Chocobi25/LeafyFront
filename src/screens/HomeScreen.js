import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal, Animated, Dimensions } from 'react-native';
import { Colors } from '../styles/colors';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreen({ navigation }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [helpVisible, setHelpVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(Dimensions.get('window').width)).current;

  const openMenu = () => {
    setMenuVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: Dimensions.get('window').width,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setMenuVisible(false));
  };
  const contentData = [
    { id: '1', text: '아래 콘텐츠 1' },
    { id: '2', text: '아래 콘텐츠 2' },
    { id: '3', text: '아래 콘텐츠 3' },
  ];
  return (
    <View style={styles.container}>
      {/* 상단바 */}
      <View style={styles.header}>
        <Text style={styles.logo}>Leafy</Text>
        <View style={styles.icons}>
          <TouchableOpacity onPress={() => setHelpVisible(true)}>
            <MaterialIcons name="help-outline" size={26} color={Colors.dark} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Planner')}>
            <MaterialCommunityIcons name="calendar-plus" size={26} color={Colors.dark} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity onPress={openMenu}>
            <MaterialIcons name="menu" size={26} color={Colors.dark} style={styles.icon} />
          </TouchableOpacity>
        </View>
      </View>

      {/* 메뉴 모달 - 오른쪽 슬라이드 */}
      <Modal
        visible={menuVisible}
        transparent={true}
        animationType="none"
        onRequestClose={closeMenu}
      >
        <View style={styles.menuModalOverlay}>
          <Animated.View style={[styles.menuModalRightContent, { transform: [{ translateX: slideAnim }] }]}>
            <View style={styles.menuHeaderRow}>
              <Text style={styles.menuTitle}>메뉴</Text>
              <TouchableOpacity style={styles.menuCloseBtnRight} onPress={closeMenu}>
                <MaterialIcons name="close" size={28} color={Colors.dark} />
              </TouchableOpacity>
            </View>
            {/* 메뉴 항목 추가 가능 */}
          </Animated.View>
        </View>
      </Modal>

      {/* 도움말(팝업) 모달 */}
      <Modal
        visible={helpVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setHelpVisible(false)}
      >
        <View style={styles.helpModalOverlay}>
          <View style={styles.helpModalContent}>
            <TouchableOpacity style={styles.helpCloseBtn} onPress={() => setHelpVisible(false)}>
              <MaterialIcons name="close" size={24} color={Colors.dark} />
            </TouchableOpacity>
            <Text style={styles.helpTitle}>도움말</Text>
            <Text style={styles.helpText}>여기에 팝업 도움말 내용을 작성하세요.</Text>
          </View>
        </View>
      </Modal>

      {/* 메인 콘텐츠 */}
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* 만들기 섹션 */}
        <View style={styles.travelRow}>
          <View style={styles.travelBox}>
            <Text style={[
              styles.question,
              {
                textAlign: 'right',
                alignSelf: 'stretch',
                marginTop: 0,
                marginBottom: 24,
                lineHeight: 30,
              },
            ]}>
              나만의 친환경 여행을{"\n"}만들어볼까요?
            </Text>
            <TouchableOpacity
              style={[
                styles.createButton,
                { alignSelf: 'flex-start', marginLeft: 13, marginTop: 24 }
              ]}
              onPress={() => navigation.navigate('RegionSelect')}
            >
              <Text style={styles.createButtonText}>만들기</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.statusColumn}>
            <View style={[styles.statusBox, { marginBottom: 8, height: 55}]}>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={[styles.circle, { width: 63, height: 63, borderRadius: 40 }]} />
              </View>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={styles.levelText}>LEVEL</Text>
              </View>
            </View>

            <View style={[styles.statusBox, { height: 55 }]}>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <MaterialCommunityIcons name="chart-bar" size={55} color={Colors.dark} />
              </View>
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={styles.co2Text}>누적 탄소량</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 이벤트 안내 */}
        <View style={styles.box}>
          <Text style={styles.textCenter}>
            이벤트
          </Text>
        </View>

        {/* 아래 스크롤 콘텐츠 - 여러 개의 큰 박스 */}
        {contentData.map(item => (
          <View key={item.id} style={styles.largeBox}>
            <Text style={styles.textCenter}>{item.text}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  scroll: {
    paddingBottom: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.dark,
  },
  icons: {
    flexDirection: 'row',
    gap: 10,
  },
  icon: {
    color: Colors.dark,
    marginLeft: 12,
  },
  box: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.dark,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    color: Colors.dark,
    marginBottom: 20,
  },
  createButton: {
    backgroundColor: Colors.green,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    borderRadius: 12,
    marginTop: 10,
  },
  createButtonText: {
    color: Colors.white,
    fontSize: 16,
  },
  travelRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    marginBottom: 20,
    minHeight: 180,
  },
  travelBox: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.dark,
    borderRadius: 16,
    flex: 1,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    padding: 12,
  },
  statusColumn: {
    flex: 1,
    height: '100%',
    justifyContent: 'stretch',
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.dark,
    borderRadius: 10,
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: Colors.white,
    minWidth: 0,
    marginBottom: 0,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ccc',
    marginRight: 8,
  },
  levelText: {
    color: Colors.dark,
    fontSize: 14,
  },
  barIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  co2Text: {
    fontSize: 14,
    color: Colors.dark,
  },
  textCenter: {
    textAlign: 'center',
    color: Colors.dark,
    fontSize: 14,
  },
  largeBox: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.dark,
    borderRadius: 16,
    padding: 30,
    marginBottom: 24,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },
  menuModalRightContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    width: '65%',
    height: '100%',
    padding: 20,
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  menuHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  menuCloseBtnRight: {
    marginLeft: 8,
    padding: 4,
    marginTop: 20,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.dark,
    marginBottom: 20,
  },
  helpModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  helpModalContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  helpCloseBtn: {
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  helpTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.dark,
    marginBottom: 10,
  },
  helpText: {
    fontSize: 14,
    color: Colors.dark,
    textAlign: 'center',
  },
});

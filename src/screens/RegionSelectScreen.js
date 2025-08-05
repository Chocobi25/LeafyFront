import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../styles/colors';

const regions = {
  '서울특별시': ['서울'],
  '부산광역시': ['부산'],
  '대구광역시': ['대구'],
  '인천광역시': ['인천'],
  '광주광역시': ['광주'],
  '대전광역시': ['대전'],
  '울산광역시': ['울산'],
  '세종특별자치시': ['세종'],
  '경기도': ['수원', '고양', '성남', '용인', '부천', '안양', '평택', '의정부', '남양주', '화성', '하남'],
  '강원도': ['춘천', '원주', '강릉', '동해', '태백', '속초', '삼척', '홍천', '횡성', '영월', '평창', '정선', '철원', '화천', '양구', '인제', '고성', '양양'],
  '충청북도': ['청주', '충주', '제천', '보은', '옥천', '영동', '진천', '괴산', '음성', '단양'],
  '충청남도': ['천안', '공주', '보령', '아산', '서산', '논산', '계룡', '당진', '금산', '부여', '서천', '청양', '홍성', '예산', '태안'],
  '전라북도': ['전주', '군산', '익산', '정읍', '남원', '김제', '완주', '진안', '무주', '장수', '임실', '순창', '고창', '부안'],
  '전라남도': ['목포', '여수', '순천', '나주', '광양', '담양', '곡성', '구례', '고흥', '보성', '화순', '장흥', '강진', '해남', '영암', '무안', '함평', '영광', '장성', '완도', '진도', '신안'],
  '경상북도': ['포항', '경주', '김천', '안동', '구미', '영주', '영천', '상주', '문경', '경산', '군위', '의성', '청송', '영양', '영덕', '청도', '고령', '성주', '칠곡', '예천', '봉화', '울진', '울릉'],
  '경상남도': ['창원', '진주', '통영', '사천', '김해', '밀양', '거제', '양산', '의령', '함안', '창녕', '고성', '남해', '하동', '산청', '함양', '거창', '합천'],
  '제주특별자치도': ['제주'],
};

export default function RegionSelectScreen({ navigation }) {
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [activeBox, setActiveBox] = useState('departure');
  const [selectedRegion, setSelectedRegion] = useState(null);

  const handleSelect = (name) => {
    if (activeBox === 'departure') setDeparture(name);
    else setArrival(name);
    setSelectedRegion(null); // 선택 후 지역 리스트 초기화
  };

  const canProceed = departure && arrival;

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()}>
          <Ionicons name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="help-circle-outline" size={28} color="#333" />
        </TouchableOpacity>
      </View>

      <View style={styles.selectRow}>
        <TouchableOpacity
          style={[styles.selectBox, activeBox === 'departure' && styles.activeBox]}
          onPress={() => setActiveBox('departure')}
        >
          <View style={styles.capsuleLabel}>
            <Text style={styles.capsuleLabelText}>출발</Text>
          </View>
          <Text style={styles.selectValue}>{departure || '선택하세요'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.swapButton}
          onPress={() => {
            setDeparture(arrival);
            setArrival(departure);
          }}
        >
          <Ionicons name="swap-horizontal" size={32} color={Colors.green} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.selectBox, activeBox === 'arrival' && styles.activeBox]}
          onPress={() => setActiveBox('arrival')}
        >
          <View style={styles.capsuleLabel}>
            <Text style={styles.capsuleLabelText}>도착</Text>
          </View>
          <Text style={styles.selectValue}>{arrival || '선택하세요'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tableBox}>
        {selectedRegion ? (
          <>
            <View style={styles.backHeader}>
              <TouchableOpacity onPress={() => setSelectedRegion(null)}>
                <Ionicons name="chevron-back" size={24} color={Colors.dark} />
              </TouchableOpacity>
              <Text style={styles.backTitle}>{selectedRegion}</Text>
            </View>
            <FlatList
              data={[`${selectedRegion} 전체`, ...regions[selectedRegion]]}
              keyExtractor={(item) => item}
              numColumns={2}
              columnWrapperStyle={styles.tableRowWrapper}
              renderItem={({ item }) => {
                const isWholeRegion = item.endsWith(' 전체');
                const displayName = isWholeRegion ? item.replace(' 전체', '') : item;

                return (
                  <TouchableOpacity
                    style={styles.tableCell}
                    onPress={() => handleSelect(displayName)}
                  >
                    <Text style={styles.tableText}>{item}</Text>
                  </TouchableOpacity>
                );
              }}
            />
          </>
        ) : (
          <FlatList
            data={Object.keys(regions)}
            keyExtractor={(item) => item}
            numColumns={2}
            columnWrapperStyle={styles.tableRowWrapper}
            renderItem={({ item }) => {
              const cities = regions[item];
              const isSingleCity = cities.length === 1;

              return (
                <TouchableOpacity
                  style={styles.tableCell}
                  onPress={() => {
                    if (isSingleCity) {
                      handleSelect(cities[0]);
                    } else {
                      setSelectedRegion(item);
                    }
                  }}
                >
                  <Text style={styles.tableText}>{item}</Text>
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>

      <TouchableOpacity
        style={[styles.nextButton, { opacity: canProceed ? 1 : 0.4 }]}
        disabled={!canProceed}
        onPress={() => navigation.navigate('DateSelect', { arrival })}
      >
        <Text style={styles.nextButtonText}>다음</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  selectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  selectBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingVertical: 48,
    paddingHorizontal: 18,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 1.2,
    borderColor: Colors.dark,
    position: 'relative',
    minHeight: 140,
  },
  activeBox: {
    borderColor: Colors.green,
    borderWidth: 2,
    backgroundColor: '#eaffea',
  },
  selectValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 18,
  },
  swapButton: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 28,
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tableBox: {
    flex: 0.88,
    marginHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    marginBottom: 30,
  },
  tableRowWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  tableCell: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    minHeight: 60,
    elevation: 1,
  },
  tableText: {
    fontSize: 17,
    color: '#222',
    fontWeight: '500',
  },
  capsuleLabel: {
    position: 'absolute',
    top: 18,
    minWidth: 80,
    height: 32,
    backgroundColor: Colors.green,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    zIndex: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  capsuleLabelText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 2,
  },
  nextButton: {
    position: 'absolute',
    right: 24,
    bottom: 30,
    backgroundColor: Colors.green,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 25,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  backHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 14,
    marginBottom: 12,
  },
  backTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.dark,
    marginLeft: 4,
  },
});

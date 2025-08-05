import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ScrollView, Modal, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapComponent from '../component/MapComponent';
import { Colors } from '../styles/colors';
import { useRoute } from '@react-navigation/native';
import { fetchPlacesByArrival } from '../api/PlaceApi';


const categories = ['자연', '문화', '체험', '음식'];
const categoryEnumToKor = {
  NATURE: '자연',
  FOOD: '음식',
  EXPERIENCE: '체험',
  CULTURE: '문화',
};

export default function PlaceSelectScreen({ navigation }) {
  const route = useRoute();
  const {arrival, startDate, endDate } = route.params;
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [showSelectedOnly, setShowSelectedOnly] = useState(false);
  const [places, setPlaces] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPlaceDetail, setSelectedPlaceDetail] = useState(null);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const response = await fetchPlacesByArrival(arrival);
        setPlaces(response);
      } catch (error) {
        console.error('장소 불러오기 실패:', error);
      }
    };

    fetchPlaces();
    
  }, [arrival]);

  const filteredPlaces = places.filter(p =>
    showSelectedOnly ? selectedPlaces.includes(p.id) : categoryEnumToKor[p.category] === selectedCategory
  );

  const togglePlace = (id) => {
    setSelectedPlaces((prev) =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const openDetail = (place) => {
    setSelectedPlaceDetail(place);
    setModalVisible(true);
  };

  const handleNext = () => {
    navigation.navigate('ReviewScreen', {
      arrival,
      startDate,
      endDate,
      selectedPlaces,
    });
  };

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

      {/* 카카오 지도 표시 */}
      <View style={styles.mapBox}>
        <MapComponent keyword={arrival} />
      </View>

      {/* 장소 카드 섹션 */}
      <View style={styles.cardBox}>
        <View style={styles.categoryRowWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow} contentContainerStyle={{ alignItems: 'center', paddingVertical: 8 }}>
            {categories.map(category => (
              <TouchableOpacity
                key={category}
                style={[styles.categoryCapsule, selectedCategory === category && styles.categoryCapsuleSelected]}
                onPress={() => {
                  setSelectedCategory(category);
                  setShowSelectedOnly(false);
                }}>
                <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextSelected]}>{category}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.cartButton} onPress={() => setShowSelectedOnly(prev => !prev)}>
              <Ionicons name="cart-outline" size={28} color={showSelectedOnly ? Colors.green : '#888'} />
            </TouchableOpacity>
          </ScrollView>
        </View>

        <FlatList
          data={filteredPlaces}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => {
            const checked = selectedPlaces.includes(item.id);
            return (
              <TouchableOpacity style={styles.placeCard} onPress={() => openDetail(item)}>
                <TouchableOpacity style={styles.checkboxTopRight} onPress={() => togglePlace(item.id)}>
                  <Ionicons name={checked ? 'checkbox' : 'checkbox-outline'} size={24} color={checked ? Colors.green : '#bbb'} />
                </TouchableOpacity>
                {item.imageUrl && (
                  <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: 80 }} />
                )}
                <Text style={styles.placeNameTopLeft} numberOfLines={1}>{item.title}</Text>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>장소가 없습니다.</Text>}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      </View>

      {/* 다음 버튼 */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextButtonText}>다음</Text>
      </TouchableOpacity>

      {/* 상세정보 모달 */}
      <Modal visible={modalVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalCloseIcon}>
              <Ionicons name="close" size={28} color="#333" />
            </TouchableOpacity>
            <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
              {selectedPlaceDetail?.imageUrl && (
                <Image source={{ uri: selectedPlaceDetail.imageUrl }} style={styles.modalImageLarge} />
              )}
              <Text style={styles.modalTitle}>{selectedPlaceDetail?.title}</Text>
              <Text style={styles.modalCategory}>{categoryEnumToKor[selectedPlaceDetail?.category]}</Text>
              <Text style={styles.modalDesc}>{selectedPlaceDetail?.description}</Text>
              <Text style={styles.modalInfo}>주소: {selectedPlaceDetail?.address}</Text>
              <Text style={styles.modalInfo}>전화: {selectedPlaceDetail?.tel}</Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  mapBox: {
    height: 230,
    margin: 16,
    marginTop: -13,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  
  cardBox: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    height: 455, // 고정 크기
    marginBottom: 90, // 다음 버튼 위까지만 오도록 여유
    marginTop: -8, // 약간 위로 올림
  },
  categoryRowWrapper: {
    marginBottom: -4,
  },
  categoryRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  categoryCapsule: {
    backgroundColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 7,
    marginRight: 8,
    borderWidth: 2,
    borderColor: '#ccc',
  },
  categoryCapsuleSelected: {
    backgroundColor: Colors.green,
    borderColor: Colors.green,
  },
  categoryText: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
  },
  categoryTextSelected: {
    color: '#fff',
  },
  cartButton: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: '#f3f7f0',
    alignItems: 'center',
    justifyContent: 'center',
    height: 32,
    width: 32,
  },
  placeCard: {
    width: 155,      // 원하는 고정 너비(px)
    height: 145,     // 원하는 고정 높이(px)
    backgroundColor: '#f8f8f8',
    borderRadius: 14,
    margin: 6,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 0,
  },
  checkboxTopRight: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
  },
  placeNameTopLeft: {
    position: 'absolute',
    top: 10,
    left: 12,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#222',
    textAlign: 'left',
    width: '60%',
  },
  placeItem: {
    // legacy, not used
  },
  nextButton: {
    position: 'absolute',
    right: 24,
    bottom: 30,
    backgroundColor: Colors.green,
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 25,
    elevation: 3,
  },
  nextButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: '90%',
    height: '80%',
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
    alignItems: 'center',
    position: 'relative',
  },
  modalCloseIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 2,
    padding: 4,
  },
  modalImageLarge: {
    width: '100%',
    height: 170,
    borderRadius: 16,
    marginBottom: 18,
    resizeMode: 'cover',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.dark,
    marginBottom: 6,
    textAlign: 'center',
  },
  modalCategory: {
    fontSize: 15,
    color: Colors.green,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalDesc: {
    fontSize: 15,
    color: '#333',
    marginBottom: 14,
    textAlign: 'center',
  },
  modalInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    textAlign: 'center',
  },
});


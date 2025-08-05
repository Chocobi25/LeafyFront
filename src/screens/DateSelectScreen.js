import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import { useRoute } from '@react-navigation/native';
import { Colors } from '../styles/colors';

function getKoreaToday() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const koreaTime = new Date(utc + 9 * 60 * 60000);
  return koreaTime.toISOString().split('T')[0];
}

export default function DateSelectScreen({ navigation }) {
  const route = useRoute();
  const { arrival } = route.params; // RegionSelect에서 전달된 도착지

  const [range, setRange] = useState({ start: '', end: '' });
  const today = getKoreaToday();

  const onDayPress = (day) => {
    if (!range.start || (range.start && range.end)) {
      setRange({ start: day.dateString, end: '' });
    } else if (range.start === day.dateString) {
      setRange({ start: '', end: '' }); // 같은 날짜 두 번 클릭 시 초기화
    } else {
      if (day.dateString < range.start) {
        setRange({ start: day.dateString, end: range.start });
      } else {
        setRange({ start: range.start, end: day.dateString });
      }
    }
  };

  const getMarkedDates = () => {
    if (!range.start) return {};

    const marked = {};

    if (!range.end || range.start === range.end) {
      marked[range.start] = {
        startingDay: true,
        endingDay: true,
        color: Colors.green,
        textColor: Colors.white,
      };
      return marked;
    }

    let start = new Date(range.start);
    let end = new Date(range.end);
    if (start > end) [start, end] = [end, start];

    let cur = new Date(start);
    while (cur <= end) {
      const d = cur.toISOString().split('T')[0];

      marked[d] = {
        color: Colors.green,
        textColor: Colors.white,
        ...(d === range.start ? { startingDay: true } : {}),
        ...(d === range.end ? { endingDay: true } : {}),
        ...(d !== range.start && d !== range.end ? {
          startingDay: false,
          endingDay: false
        } : {}),
      };

      cur.setDate(cur.getDate() + 1);
    }

    return marked;
  };

  return (
    <View style={[styles.container, { backgroundColor: Colors.background }]}>
      {/* 상단 바 */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()}>
          <Ionicons name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="help-circle-outline" size={28} color="#333" />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>여행 기간을 선택하세요</Text>

      {/* 선택된 날짜 텍스트 (자리 고정용 View 포함) */}
      <View style={styles.dateContainer}>
        {range.start && range.end ? (
          <Text style={styles.dateText}>{range.start} ~ {range.end}</Text>
        ) : (
          <Text style={[styles.dateText, { opacity: 0 }]}>0000-00-00 ~ 0000-00-00</Text>
        )}
      </View>

      <Calendar
        style={styles.calendar}
        markingType="period"
        markedDates={getMarkedDates()}
        minDate={today}
        onDayPress={onDayPress}
        theme={{
          todayTextColor: Colors.green,
          selectedDayBackgroundColor: Colors.green,
          selectedDayTextColor: Colors.white,
          textDayFontWeight: 'bold',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: 'bold',
          arrowColor: Colors.green,
        }}
      />

      <TouchableOpacity
        style={[
          styles.nextButton,
          { opacity: !range.start || !range.end ? 0.3 : 1 },
        ]}
        disabled={!range.start || !range.end}
        onPress={async () => {
          navigation.navigate('PlaceSelect', {
            arrival,
            startDate: range.start,
            endDate: range.end,
          });
        }}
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.dark,
    marginLeft: 24,
  },
  dateContainer: {
    height: 24,
    marginTop: 6,
    marginBottom: 14,
    marginLeft: 24,
    justifyContent: 'center',
  },
  dateText: {
    fontSize: 16,
    color: Colors.dark,
  },
  calendar: {
    borderRadius: 16,
    marginHorizontal: 18,
    marginBottom: 20,
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible',
    elevation: 2,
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
});

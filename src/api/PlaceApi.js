import client from './apiClient';

export const fetchPlacesByArrival = async (arrivalName) => {
  try {
    const response = await client.get(`/places`, {
      params: { arrival: arrivalName },
    });
    return response.data;
  } catch (error) {
    console.error('장소 가져오기 실패:', error);
    throw error;
  }
};
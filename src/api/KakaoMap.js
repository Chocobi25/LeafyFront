export const kakaoMap = (keyword) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Kakao Map</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    html, body, #map {
      margin: 0; padding: 0;
      width: 100%; height: 100%;
      background-color: #eee;
    }
  </style>
</head>
<body>
  <div id="map"></div>

  <script src="https://dapi.kakao.com/v2/maps/sdk.js?appkey=&libraries=services"></script>

  <script>
    kakao.maps.load(function() {
      console.log("Kakao maps loaded");
      var mapContainer = document.getElementById('map');
      var mapOption = {
        center: new kakao.maps.LatLng(37.5665, 126.9780),
        level: 4
      };
      var map = new kakao.maps.Map(mapContainer, mapOption);
      var ps = new kakao.maps.services.Places();
      const keywordDecoded = decodeURIComponent("${keyword}");
      
      ps.keywordSearch(keywordDecoded, function(data, status) {
        console.log("Search status:", status);
        if (status === kakao.maps.services.Status.OK) {
          var coords = new kakao.maps.LatLng(data[0].y, data[0].x);
          var marker = new kakao.maps.Marker({
            map: map,
            position: coords
          });
          map.setCenter(coords);
        } else if (status === kakao.maps.serviceㅁs.Status.ZERO_RESULT) {
          console.log('검색 결과 없음');
        } else {
          console.log('검색 실패: ' + status);
        }
      });
    });
  </script>
</body>
</html>
`;

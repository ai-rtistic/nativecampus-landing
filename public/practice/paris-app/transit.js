// 걷는 시간과 기준은 분 단위예요. 기준과 같으면 도보를 유지해요.
function suggestTransit(walk, threshold) {
  return walk > threshold
}
// 출발지와 도착지에서 걷는 시간은 합쳐서 한 번만 더해요.
function transitMinutes(walk, wait, ride) {
  return walk + wait + ride
}

"use client"

import { useState } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Container } from "@/components/ui/container"

// 지원 도시 목록 (참고용)
const supportedCities = [
  "서울", "부산", "대구", "인천", "광주", "대전", "울산", 
  "수원", "성남", "고양", "용인", "청주", "전주", "천안", 
  "안산", "안양", "창원", "제주"
]



interface WeatherData {
  region: string
  temperature: string
  humidity: string
  windSpeed: string
  precipitationType: string
  emoji: string
}

const WeatherApp = () => {
  const [inputCity, setInputCity] = useState<string>("")
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>("")

  const getWeather = async (cityInput: string) => {
    if (!cityInput.trim()) {
      setError("도시 이름을 입력해주세요.")
      return
    }

    setLoading(true)
    setError("")

    try {
      // 서버사이드 API Route 호출 (CORS 문제 해결)
      const response = await fetch(`/api/weather?region=${encodeURIComponent(cityInput.trim())}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      setWeatherData({
        region: data.region,
        temperature: data.temperature,
        humidity: data.humidity,
        windSpeed: data.windSpeed,
        precipitationType: data.precipitationType,
        emoji: data.emoji
      })

    } catch (err: any) {
      console.error("날씨 정보를 가져오는 중 오류 발생:", err)
      setError(err.message || "날씨 정보를 가져올 수 없습니다. 잠시 후 다시 시도해주세요.")
    } finally {
      setLoading(false)
    }
  }

  const handleSearchWeather = () => {
    getWeather(inputCity)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearchWeather()
    }
  }

  return (
    <Container>
      <Card className="text-center">
        <CardHeader>
          <h1 className="text-2xl font-bold text-black">🌤️ 실시간 날씨 정보</h1>
          <p className="text-sm text-gray-600">기상청 API 연동</p>
        </CardHeader>
        <CardContent>
          {/* 도시 입력 */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-black mb-4">🌍 도시 검색</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Input
                type="text"
                value={inputCity}
                onChange={(e) => setInputCity(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="도시 이름을 입력하세요 (예: 서울, Seoul, 부산)"
                className="flex-1"
                disabled={loading}
              />
              <Button 
                onClick={handleSearchWeather}
                disabled={loading || !inputCity.trim()}
                className="bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 px-6 py-3"
              >
                {loading ? "조회 중..." : "🔍 날씨 조회"}
              </Button>
            </div>
            
            {/* 지원 도시 예시 */}
            <div className="mt-4 text-sm text-gray-600">
              <p className="mb-2">💡 지원하는 주요 도시:</p>
              <div className="flex flex-col gap-2 items-center">
                <div className="flex gap-2">
                  {["서울", "부산", "대구", "인천", "광주"].map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setInputCity(city)
                        getWeather(city)
                      }}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                      style={{borderRadius: '8px'}}
                      disabled={loading}
                    >
                      {city}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  {["대전", "울산", "수원", "제주"].map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setInputCity(city)
                        getWeather(city)
                      }}
                      className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                      style={{borderRadius: '8px'}}
                      disabled={loading}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 에러 메시지 */}
          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-700" style={{borderRadius: '12px'}}>
              ⚠️ {error}
            </div>
          )}

          {/* 날씨 정보 표시 */}
          {weatherData && (
            <div className="mb-8 p-6 bg-blue-50 border border-blue-200" style={{borderRadius: '16px'}}>
              <div className="mb-4" style={{fontSize: '8rem'}}>{weatherData.emoji}</div>
              <h2 className="text-2xl font-bold text-black mb-4">{weatherData.region}</h2>
              
              <div className="grid grid-cols-2 gap-4 text-left max-w-md mx-auto">
                <div className="bg-gray-100 p-3 border border-gray-300" style={{borderRadius: '12px'}}>
                  <div className="text-sm text-gray-600">기온</div>
                  <div className="text-2xl font-bold text-black">{weatherData.temperature}°C</div>
                </div>
                <div className="bg-gray-100 p-3 border border-gray-300" style={{borderRadius: '12px'}}>
                  <div className="text-sm text-gray-600">습도</div>
                  <div className="text-2xl font-bold text-black">{weatherData.humidity}%</div>
                </div>
                <div className="bg-gray-100 p-3 border border-gray-300" style={{borderRadius: '12px'}}>
                  <div className="text-sm text-gray-600">풍속</div>
                  <div className="text-2xl font-bold text-black">{weatherData.windSpeed}m/s</div>
                </div>
                <div className="bg-gray-100 p-3 border border-gray-300" style={{borderRadius: '12px'}}>
                  <div className="text-sm text-gray-600">강수형태</div>
                  <div className="text-lg font-bold text-black">{weatherData.precipitationType}</div>
                </div>
              </div>
            </div>
          )}


        </CardContent>
      </Card>
    </Container>
  )
}

export default WeatherApp

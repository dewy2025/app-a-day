import { NextRequest, NextResponse } from 'next/server'

// 지역별 좌표 설정 (기상청 격자 좌표)
const regionMap = {
  // 기본 제공 도시
  "서울": { nx: 60, ny: 127 },
  "대전": { nx: 67, ny: 100 },
  "울산": { nx: 102, ny: 84 },
  "부산": { nx: 98, ny: 76 },
  "인천": { nx: 55, ny: 124 },
  "대구": { nx: 89, ny: 90 },
  "광주": { nx: 58, ny: 74 },
  "수원": { nx: 60, ny: 121 },
  "성남": { nx: 63, ny: 124 },
  "고양": { nx: 57, ny: 128 },
  "용인": { nx: 64, ny: 119 },
  "청주": { nx: 69, ny: 106 },
  "전주": { nx: 63, ny: 89 },
  "천안": { nx: 68, ny: 100 },
  "안산": { nx: 58, ny: 121 },
  "안양": { nx: 59, ny: 123 },
  "창원": { nx: 90, ny: 77 },
  "제주": { nx: 52, ny: 38 },
  
  // 영어 도시명도 지원
  "seoul": { nx: 60, ny: 127 },
  "busan": { nx: 98, ny: 76 },
  "incheon": { nx: 55, ny: 124 },
  "daegu": { nx: 89, ny: 90 },
  "gwangju": { nx: 58, ny: 74 },
  "daejeon": { nx: 67, ny: 100 },
  "ulsan": { nx: 102, ny: 84 },
  "jeju": { nx: 52, ny: 38 },
} as const

// 도시명 정규화 함수
const normalizeCity = (city: string): string | null => {
  const cityLower = city.toLowerCase().trim()
  const cityOriginal = city.trim()
  
  // 정확히 일치하는 경우
  if (cityOriginal in regionMap) return cityOriginal
  if (cityLower in regionMap) return cityLower
  
  // 부분 일치 검색 (한국어)
  for (const region of Object.keys(regionMap)) {
    if (cityOriginal.includes(region) || region.includes(cityOriginal)) {
      return region
    }
  }
  
  return null
}

type RegionType = keyof typeof regionMap

// 강수형태 코드 변환
const getPrecipitationType = (ptyCode: string) => {
  const types: { [key: string]: string } = {
    "0": "없음",
    "1": "비",
    "2": "비/눈",
    "3": "눈",
    "5": "빗방울",
    "6": "빗방울눈날림",
    "7": "눈날림"
  }
  return types[ptyCode] || "알 수 없음"
}

// 날씨 상태에 따른 이모지 반환
const getWeatherEmoji = (ptyCode: string, temp: number) => {
  if (ptyCode === "1" || ptyCode === "2" || ptyCode === "5" || ptyCode === "6") return "🌧️"
  if (ptyCode === "3" || ptyCode === "7") return "❄️"
  if (temp >= 25) return "☀️"
  if (temp >= 20) return "⛅"
  if (temp >= 15) return "☁️"
  return "🌫️"
}

export async function GET(request: NextRequest) {
  try {
    // URL에서 지역 파라미터 추출
    const { searchParams } = new URL(request.url)
    const inputRegion = searchParams.get('region')
    
    // API 키 확인
    const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY
    if (!API_KEY || API_KEY === "여기에_발급받은_기상청_API_키를_입력하세요") {
      return NextResponse.json(
        { 
          error: "API 키가 설정되지 않았습니다", 
          message: ".env.local 파일에 NEXT_PUBLIC_WEATHER_API_KEY를 설정해주세요" 
        },
        { status: 500 }
      )
    }

    // 입력값 확인
    if (!inputRegion) {
      return NextResponse.json(
        { 
          error: "도시 이름을 입력해주세요", 
          message: "region 파라미터가 필요합니다" 
        },
        { status: 400 }
      )
    }

    // 도시명 정규화
    const normalizedRegion = normalizeCity(inputRegion)
    if (!normalizedRegion) {
      const supportedCities = Object.keys(regionMap).filter(city => city.length > 2) // 한국어 도시만
      return NextResponse.json(
        { 
          error: `"${inputRegion}"은(는) 지원하지 않는 지역입니다`, 
          supportedRegions: supportedCities.slice(0, 10), // 상위 10개만 표시
          message: "지원하는 지역: " + supportedCities.slice(0, 5).join(", ") + " 등"
        },
        { status: 400 }
      )
    }

    const { nx, ny } = regionMap[normalizedRegion as keyof typeof regionMap]
    
    // 현재 시각 기준 (base_date, base_time 설정)
    const now = new Date()
    const baseDate = now.toISOString().slice(0, 10).replace(/-/g, '')
    
    // 기상청 초단기 실황은 매시간 40분 이후에 최신값이 제공됨 → 직전 정시 사용
    const previousHour = new Date(now.getTime() - 60 * 60 * 1000)
    const baseTime = previousHour.getHours().toString().padStart(2, '0') + "00"

    const url = `http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtNcst?serviceKey=${API_KEY}&numOfRows=10&pageNo=1&dataType=JSON&base_date=${baseDate}&base_time=${baseTime}&nx=${nx}&ny=${ny}`

    console.log(`🌤️ 날씨 API 호출: ${inputRegion} → ${normalizedRegion} (${nx}, ${ny}) - ${baseDate} ${baseTime}`)

    // 기상청 API 호출
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      // 타임아웃 설정
      signal: AbortSignal.timeout(10000)
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()

    // API 응답 검증
    if (!data.response) {
      throw new Error("API 응답 형식이 올바르지 않습니다")
    }

    if (data.response.header.resultCode !== "00") {
      throw new Error(`기상청 API 에러: ${data.response.header.resultMsg}`)
    }

    if (!data.response.body?.items?.item) {
      throw new Error("날씨 데이터가 없습니다")
    }

    const items = data.response.body.items.item
    const result: { [key: string]: string } = {}
    
    // 배열이 아닌 경우 배열로 변환 (단일 항목인 경우)
    const itemsArray = Array.isArray(items) ? items : [items]
    
    itemsArray.forEach((item: any) => {
      result[item.category] = item.obsrValue
    })

    const temperature = result.T1H || "정보 없음"
    const humidity = result.REH || "정보 없음"
    const windSpeed = result.WSD || "정보 없음"
    const precipitationType = getPrecipitationType(result.PTY || "0")
    const emoji = getWeatherEmoji(result.PTY || "0", parseFloat(temperature))

    const weatherData = {
      region: normalizedRegion,
      temperature,
      humidity,
      windSpeed,
      precipitationType,
      emoji,
      timestamp: now.toISOString(),
      baseDate,
      baseTime
    }

    console.log(`✅ 날씨 조회 성공: ${inputRegion} → ${normalizedRegion} ${temperature}°C`)

    return NextResponse.json(weatherData)

  } catch (error: any) {
    console.error("❌ 날씨 API 에러:", error)
    
    // 에러 타입별 상세 메시지
    let errorMessage = "날씨 정보를 가져올 수 없습니다"
    let statusCode = 500

    if (error.name === 'TimeoutError') {
      errorMessage = "API 호출 시간이 초과되었습니다"
      statusCode = 408
    } else if (error.message.includes("HTTP error")) {
      errorMessage = "기상청 서버에 연결할 수 없습니다"
      statusCode = 502
    } else if (error.message.includes("API 에러")) {
      errorMessage = error.message
      statusCode = 400
    }

    return NextResponse.json(
      { 
        error: errorMessage,
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: statusCode }
    )
  }
}

// POST 메서드도 지원 (같은 로직)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const region = body.region
    
    // GET 요청과 동일한 로직이지만 body에서 region을 받음
    const url = new URL(request.url)
    url.searchParams.set('region', region)
    
    const newRequest = new NextRequest(url, { method: 'GET' })
    return GET(newRequest)
    
  } catch (error) {
    return NextResponse.json(
      { error: "잘못된 요청 형식입니다" },
      { status: 400 }
    )
  }
}
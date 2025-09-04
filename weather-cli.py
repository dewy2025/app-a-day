#!/usr/bin/env python3
"""
사용자 입력 도시 이름으로 날씨 정보를 조회하는 CLI 프로그램
"""

import requests
import datetime
import sys
import json
from typing import Dict, Optional

# 확장된 지역별 좌표 설정 (주요 도시 추가)
REGION_MAP = {
    # 기본 제공 도시
    "서울": {"nx": 60, "ny": 127},
    "대전": {"nx": 67, "ny": 100},
    "울산": {"nx": 102, "ny": 84},
    
    # 추가 주요 도시
    "부산": {"nx": 98, "ny": 76},
    "인천": {"nx": 55, "ny": 124},
    "대구": {"nx": 89, "ny": 90},
    "광주": {"nx": 58, "ny": 74},
    "수원": {"nx": 60, "ny": 121},
    "성남": {"nx": 63, "ny": 124},
    "고양": {"nx": 57, "ny": 128},
    "용인": {"nx": 64, "ny": 119},
    "청주": {"nx": 69, "ny": 106},
    "전주": {"nx": 63, "ny": 89},
    "천안": {"nx": 68, "ny": 100},
    "안산": {"nx": 58, "ny": 121},
    "안양": {"nx": 59, "ny": 123},
    "창원": {"nx": 90, "ny": 77},
    "제주": {"nx": 52, "ny": 38},
    
    # 영어 도시명도 지원
    "seoul": {"nx": 60, "ny": 127},
    "busan": {"nx": 98, "ny": 76},
    "incheon": {"nx": 55, "ny": 124},
    "daegu": {"nx": 89, "ny": 90},
    "gwangju": {"nx": 58, "ny": 74},
    "daejeon": {"nx": 67, "ny": 100},
    "ulsan": {"nx": 102, "ny": 84},
}

# ✅ 여기에 실제 기상청 API 키를 입력하세요
API_KEY = "여기에_인증키_입력"

def get_supported_cities() -> str:
    """지원하는 도시 목록을 반환합니다."""
    korean_cities = [city for city in REGION_MAP.keys() if city.isalpha() and ord(city[0]) > 127]
    english_cities = [city for city in REGION_MAP.keys() if city.isalpha() and ord(city[0]) <= 127]
    
    return f"""
지원하는 도시:
한국어: {', '.join(korean_cities)}
English: {', '.join(english_cities)}
"""

def normalize_city_name(city: str) -> Optional[str]:
    """도시 이름을 정규화하고 지원 여부를 확인합니다."""
    # 대소문자 구분 없이 검색
    city_lower = city.lower().strip()
    city_original = city.strip()
    
    # 정확히 일치하는 경우
    if city_original in REGION_MAP:
        return city_original
    if city_lower in REGION_MAP:
        return city_lower
    
    # 부분 일치 검색 (한국어)
    for region in REGION_MAP.keys():
        if city_original in region or region in city_original:
            return region
    
    return None

def get_precipitation_type(pty_code: str) -> str:
    """강수형태 코드를 변환합니다."""
    types = {
        "0": "없음",
        "1": "비",
        "2": "비/눈",
        "3": "눈",
        "5": "빗방울",
        "6": "빗방울눈날림",
        "7": "눈날림"
    }
    return types.get(pty_code, "알 수 없음")

def get_weather_emoji(pty_code: str, temp: float) -> str:
    """날씨 상태에 따른 이모지를 반환합니다."""
    if pty_code in ["1", "2", "5", "6"]:
        return "🌧️"
    elif pty_code in ["3", "7"]:
        return "❄️"
    elif temp >= 25:
        return "☀️"
    elif temp >= 20:
        return "⛅"
    elif temp >= 15:
        return "☁️"
    else:
        return "🌫️"

def get_weather(region: str) -> Dict:
    """기상청 API에서 날씨 정보를 조회합니다."""
    normalized_region = normalize_city_name(region)
    
    if not normalized_region:
        available_cities = get_supported_cities()
        raise ValueError(f"지원하지 않는 지역입니다. {available_cities}")

    nx, ny = REGION_MAP[normalized_region]["nx"], REGION_MAP[normalized_region]["ny"]

    # 현재 시각 기준 (base_date, base_time 설정)
    now = datetime.datetime.now()
    base_date = now.strftime("%Y%m%d")
    
    # 기상청 초단기 실황은 매시간 40분 이후에 최신값이 제공됨 → 직전 정시 사용
    base_time = (now - datetime.timedelta(hours=1)).strftime("%H") + "00"

    url = (
        f"http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/"
        f"getUltraSrtNcst?serviceKey={API_KEY}"
        f"&numOfRows=10&pageNo=1&dataType=JSON"
        f"&base_date={base_date}&base_time={base_time}&nx={nx}&ny={ny}"
    )

    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        data = response.json()

        if "response" not in data:
            raise Exception("API 응답 오류")

        if data["response"]["header"]["resultCode"] != "00":
            raise Exception(f"API 에러: {data['response']['header']['resultMsg']}")

        items = data["response"]["body"]["items"]["item"]
        if not items:
            raise Exception("날씨 데이터가 없습니다")

        # 데이터 파싱
        result = {item["category"]: item["obsrValue"] for item in items}

        temperature = float(result.get("T1H", 0))
        humidity = result.get("REH", "정보 없음")
        wind_speed = result.get("WSD", "정보 없음")
        precipitation = get_precipitation_type(result.get("PTY", "0"))
        emoji = get_weather_emoji(result.get("PTY", "0"), temperature)

        return {
            "지역": normalized_region,
            "기온(°C)": temperature,
            "습도(%)": humidity,
            "풍속(m/s)": wind_speed,
            "강수형태": precipitation,
            "이모지": emoji,
            "조회시간": now.strftime("%Y-%m-%d %H:%M:%S"),
            "기준시간": f"{base_date} {base_time}"
        }

    except requests.exceptions.RequestException as e:
        raise Exception(f"네트워크 오류: {str(e)}")
    except json.JSONDecodeError:
        raise Exception("API 응답 데이터 파싱 오류")
    except Exception as e:
        raise Exception(f"날씨 정보 조회 실패: {str(e)}")

def print_weather_info(weather_data: Dict):
    """날씨 정보를 보기 좋게 출력합니다."""
    print("\n" + "="*50)
    print(f"🌤️  {weather_data['지역']} 날씨 정보  {weather_data['이모지']}")
    print("="*50)
    print(f"📍 지역: {weather_data['지역']}")
    print(f"🌡️  기온: {weather_data['기온(°C)']}°C")
    print(f"💧 습도: {weather_data['습도(%)']}%")
    print(f"💨 풍속: {weather_data['풍속(m/s)']}m/s")
    print(f"🌧️  강수: {weather_data['강수형태']}")
    print("-"*50)
    print(f"⏰ 조회시간: {weather_data['조회시간']}")
    print(f"📊 기준시간: {weather_data['기준시간']}")
    print("="*50)

def main():
    """메인 CLI 프로그램"""
    print("🌤️ 날씨 정보 조회 CLI 프로그램")
    print("-" * 30)
    
    # API 키 확인
    if API_KEY == "여기에_인증키_입력":
        print("❌ API 키가 설정되지 않았습니다!")
        print("📝 API_KEY 변수에 기상청 API 키를 입력해주세요.")
        return
    
    # 명령행 인수로 도시명이 제공된 경우
    if len(sys.argv) > 1:
        city = " ".join(sys.argv[1:])
        try:
            weather_data = get_weather(city)
            print_weather_info(weather_data)
        except Exception as e:
            print(f"❌ 오류: {e}")
            print(get_supported_cities())
        return
    
    # 대화형 모드
    print("💡 사용법:")
    print("  1. 도시 이름을 입력하세요 (예: 서울, Seoul)")
    print("  2. 'list'를 입력하면 지원하는 도시 목록을 확인할 수 있습니다")
    print("  3. 'quit' 또는 'exit'를 입력하면 종료됩니다")
    print()
    
    while True:
        try:
            city = input("🏙️  도시 이름을 입력하세요: ").strip()
            
            if not city:
                continue
                
            if city.lower() in ['quit', 'exit', '종료']:
                print("👋 프로그램을 종료합니다.")
                break
                
            if city.lower() in ['list', '목록', 'cities']:
                print(get_supported_cities())
                continue
            
            weather_data = get_weather(city)
            print_weather_info(weather_data)
            
            # 추가 조회 여부 확인
            while True:
                continue_choice = input("\n🔄 다른 도시를 조회하시겠습니까? (y/n): ").strip().lower()
                if continue_choice in ['y', 'yes', '예', 'ㅇ']:
                    break
                elif continue_choice in ['n', 'no', '아니오', 'ㄴ']:
                    print("👋 프로그램을 종료합니다.")
                    return
                else:
                    print("y 또는 n을 입력해주세요.")
            
        except KeyboardInterrupt:
            print("\n\n👋 프로그램을 종료합니다.")
            break
        except Exception as e:
            print(f"❌ 오류: {e}")
            print(get_supported_cities())

if __name__ == "__main__":
    main()
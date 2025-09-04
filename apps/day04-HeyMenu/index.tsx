"use client";

import { useState } from "react";

export default function Home() {
  const [menu, setMenu] = useState("");

  // 카테고리별 메뉴 데이터
  const menus = {
    한식: ["비빔밥", "불고기", "김치찌개", "된장찌개", "갈비탕"],
    양식: ["파스타", "피자", "스테이크", "리조또", "샐러드"],
    중식: ["짜장면", "짬뽕", "탕수육", "마파두부", "깐풍기"],
    일식: ["초밥", "라멘", "돈카츠", "우동", "회덮밥"],
    동남아음식: ["쌀국수", "팟타이", "똠얌꿍", "반미", "나시고렝"],
    간식: ["떡볶이", "호떡", "붕어빵", "츄러스", "핫도그"],
    베이커리: ["크루아상", "식빵", "바게트", "마카롱", "브라우니"],
    치킨: ["후라이드 치킨", "양념치킨", "간장치킨", "치즈볼", "치킨너겟"],
    피자: ["페퍼로니 피자", "콤비네이션 피자", "고르곤졸라 피자", "마르게리타", "하와이안 피자"],
  };

  // 전체 메뉴 합치기
  const allMenus = Object.values(menus).flat();

  // 랜덤 선택 함수
  const getRandomMenu = (list: string[]) => {
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
      <h1 className="text-4xl font-bold mb-6 text-black">🍽 HeyMenu</h1>
      <p className="text-gray-600 mb-8">오늘 뭐 먹지? 카테고리를 선택하거나 랜덤픽!</p>

      {/* 메뉴 추천 결과 */}
      <div className="bg-white border border-gray-300 rounded-2xl shadow-sm p-6 mb-8 w-80 text-center">
        {menu ? (
          <p className="text-2xl font-semibold text-black">{menu}</p>
        ) : (
          <p className="text-gray-500">메뉴를 추천받아보세요!</p>
        )}
      </div>

      {/* 카테고리 버튼 */}
      <div className="flex flex-col gap-3 mb-6 w-80">
        <div className="flex gap-3 justify-center">
          {Object.keys(menus).slice(0, 5).map((category) => (
            <button
              key={category}
              className="bg-black text-white py-3 px-4 hover:bg-gray-800 transition-colors"
              style={{borderRadius: '16px'}}
              onClick={() => setMenu(getRandomMenu(menus[category as keyof typeof menus]))}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="flex gap-3 justify-center">
          {Object.keys(menus).slice(5).map((category) => (
            <button
              key={category}
              className="bg-black text-white py-3 px-4 hover:bg-gray-800 transition-colors"
              style={{borderRadius: '16px'}}
              onClick={() => setMenu(getRandomMenu(menus[category as keyof typeof menus]))}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* 랜덤픽 버튼 */}
      <button
        className="border-2 border-black text-black px-6 py-3 hover:bg-gray-100 transition-colors"
        style={{borderRadius: '16px'}}
        onClick={() => setMenu(getRandomMenu(allMenus))}
      >
        랜덤픽 🎲
      </button>
    </main>
  );
}
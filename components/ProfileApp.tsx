"use client"

import type React from "react"
import { useState } from "react"

const ProfileApp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("메시지가 전송되었습니다!")
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gray-100 border-2 border-gray-800 rounded-full mx-auto mb-6 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold mb-2 text-black">듀이</h1>
            <p className="text-lg text-gray-500">PM</p>
          </div>

          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-sm font-medium text-gray-600 mb-2">취미</h3>
              <p className="text-base text-black">Pilates, Yoga</p>
            </div>

            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-sm font-medium text-gray-600 mb-2">좋아하는 색상</h3>
              <p className="text-base text-black">Black & White</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">자기소개</h3>
              <p className="text-base text-black leading-relaxed">
                App a Day 챌린지를 통해 작은 실천의 반복을 경험하고, 매일 작은 기획과 기능 구현을 실천하여 실용성 있는
                앱을 제작할 수 있는 진 바이브 코더가 되고자 합니다.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-center text-black">프로젝트 경험</h2>
          <div className="grid gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3 text-black">모바일 앱 리뉴얼</h3>
              <p className="text-gray-700 mb-4">
                사용자 경험을 개선한 모바일 앱 전면 리뉴얼 프로젝트를 성공적으로 완료했습니다.
              </p>
              <div className="bg-gray-100 text-gray-800 px-3 py-1 text-sm inline-block rounded">🏆 UX 어워드 수상</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3 text-black">웹 플랫폼 구축</h3>
              <p className="text-gray-700 mb-4">B2B 고객을 위한 웹 플랫폼을 기획하고 개발을 주도했습니다.</p>
              <div className="bg-gray-100 text-gray-800 px-3 py-1 text-sm inline-block rounded">🏆 혁신상 수상</div>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3 text-black">데이터 분석 도구</h3>
              <p className="text-gray-700 mb-4">내부 팀을 위한 데이터 분석 및 시각화 도구를 개발했습니다.</p>
              <div className="bg-gray-100 text-gray-800 px-3 py-1 text-sm inline-block rounded">🏆 효율성 개선상</div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-center text-black">연락하기</h2>
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 text-gray-700">이름</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 text-gray-700">이메일</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-gray-700">메시지</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500 resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-black text-white py-3 px-6 font-medium rounded hover:bg-gray-800 transition-colors"
            >
              메시지 보내기
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProfileApp

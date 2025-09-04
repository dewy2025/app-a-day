"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input, Textarea } from "@/components/ui/input"
import { Container } from "@/components/ui/container"

// ProfileCard Component
const ProfileCard = () => {
  return (
    <Card className="text-center">
      <div className="relative w-24 h-24 mx-auto mb-6 overflow-hidden rounded-full border-2 border-gray-300 shadow-sm bg-gray-100">
        <Image
          src="/placeholder-user.jpg"
          alt="프로필 이미지"
          fill
          sizes="96px"
          className="object-cover rounded-full"
          priority
        />
      </div>
      <h1 className="text-3xl font-bold text-black mb-2">듀이</h1>
      <p className="text-lg text-gray-500 mb-8">PM</p>

      <div className="space-y-6 text-left">
        <div>
          <h3 className="font-bold text-black mb-2">자기소개</h3>
          <p className="text-black leading-relaxed">
            App a Day 챌린지를 통해 작은 실천의 반복을 경험하고, 매일 작은 기획과 기능 구현을 실천하여 실용성 있는 앱을
            제작할 수 있는 찐 바이브 코더가 되고자 합니다.
          </p>
        </div>

        <hr className="border-gray-200" />

        <div>
          <h3 className="font-bold text-black mb-2">취미</h3>
          <p className="text-black">Pilates, Yoga</p>
        </div>

        <hr className="border-gray-200" />

        <div>
          <h3 className="font-bold text-black mb-2">좋아하는 색상</h3>
          <p className="text-black">Black & White</p>
        </div>
      </div>
    </Card>
  )
}

// ProjectList Component
const ProjectList = () => {
  const projects = [
    {
      title: "ICT 수도권 인공지능 프로젝트 'AI로 만드는 4컷 만화 자서전'",
      award: "최우수상",
      description: "사용자 입력 기반 자서전 + 4컷 만화 웹앱 서비스 제작",
    },
    {
      title: "BlayBus MVP 해커톤 '경매 사이트 MVP 기획 및 제작'",
      award: "최우수상",
      description: "스타트업 나팔 경매 사이트 기획 및 MVP 기능 구현",
    },
    {
      title: "ICT 수도권 언어 인공지능 프로젝트 'TrendRadar'",
      award: "MVP 기획 및 제작",
      description: "신조어 분석 기반 마케팅 인사이트 제공 웹앱",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <h2 className="text-2xl font-bold text-black">프로젝트 경험</h2>
      </CardHeader>
      <CardContent>
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={index} className="border-l-4 border-gray-300 pl-4">
            <h3 className="font-bold text-black mb-1">{project.title}</h3>
            <p className="text-sm font-semibold text-gray-600 mb-2">🏆 {project.award}</p>
            <p className="text-gray-700">{project.description}</p>
          </div>
        ))}
      </div>
      </CardContent>
    </Card>
  )
}

// ContactForm Component
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("메시지가 전송되었습니다!")
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="text-2xl font-bold text-black">연락하기</h2>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="이름"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="이름을 입력하세요"
          />

          <Input
            label="이메일"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="이메일을 입력하세요"
          />

          <Textarea
            label="메시지"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            placeholder="메시지를 입력하세요"
          />

          <Button type="submit" className="w-full">
            메시지 전송
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

// Main Profile App Component
export default function ProfileApp() {
  return (
    <Container>
      <ProfileCard />
      <ProjectList />
      <ContactForm />
    </Container>
  )
}

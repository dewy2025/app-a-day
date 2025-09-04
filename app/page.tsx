"use client"

import { useState } from "react"
import { Calendar, Smartphone, Code, Zap } from "lucide-react"
import KoreanProfileApp from "@/apps/day01-profile/index"
import TodoExpenseApp from "@/apps/day02-todo/index"
import WeatherApp from "@/apps/day03-weather/index"
import HeyMenuApp from "@/apps/day04-HeyMenu/index"

const sampleApps = [
  { day: 1, name: "Profile App", emoji: "👤", tech: "React", path: "/apps/day01-profile" },
  { day: 2, name: "Todo List", emoji: "✅", tech: "React", path: "/apps/day02-todo" },
  { day: 3, name: "Weather App", emoji: "🌤️", tech: "React", path: "/apps/day03-weather" },
  { day: 4, name: "Menu App", emoji: "🍽️", tech: "React", path: "/apps/day04-HeyMenu" },
]

export default function AppADayLanding() {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null)
  const [showApp, setShowApp] = useState<string | null>(null)

  const currentMonth = "September 2025"
  const daysInMonth = 30
  const startDay = 1 // September 1st starts on Monday (1 = Monday)

  const getAppForDay = (day: number) => {
    return sampleApps.find((app) => app.day === day)
  }

  const handleAppClick = (app: (typeof sampleApps)[0]) => {
    setShowApp(app.name)
  }

  const handleBackToMain = () => {
    setShowApp(null)
  }

  const ProfileApp = () => {
    return (
      <div className="min-h-screen bg-white">
        <div className="p-8">
          <button
            onClick={handleBackToMain}
            className="mb-6 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            ← Back to Calendar
          </button>
        </div>
        <KoreanProfileApp />
      </div>
    )
  }

  const TodoApp = () => {
    return (
      <div className="min-h-screen bg-white">
        <div className="p-8">
          <button
            onClick={handleBackToMain}
            className="mb-6 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            ← Back to Calendar
          </button>
        </div>
        <TodoExpenseApp />
      </div>
    )
  }

  const WeatherAppWrapper = () => {
    return (
      <div className="min-h-screen bg-white">
        <div className="p-8">
          <button
            onClick={handleBackToMain}
            className="mb-6 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            ← Back to Calendar
          </button>
        </div>
        <WeatherApp />
      </div>
    )
  }

  if (showApp === "Profile App") {
    return <ProfileApp />
  }

  if (showApp === "Todo List") {
    return <TodoApp />
  }

  if (showApp === "Weather App") {
    return <WeatherAppWrapper />
  }

  const MenuAppWrapper = () => {
    return (
      <div className="min-h-screen bg-white">
        <div className="p-8">
          <button
            onClick={handleBackToMain}
            className="mb-6 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            ← Back to Calendar
          </button>
        </div>
        <HeyMenuApp />
      </div>
    )
  }

  if (showApp === "Menu App") {
    return <MenuAppWrapper />
  }

  const renderCalendarDay = (day: number) => {
    const app = getAppForDay(day)
    const isHovered = hoveredDay === day

    if (app) {
      return (
        <button
          key={day}
          type="button"
          className="bg-white border-2 border-black rounded-lg p-3 h-24 flex flex-col justify-center items-center transition-all duration-200 hover:shadow-lg hover:ring-2 hover:ring-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
          onMouseEnter={() => setHoveredDay(day)}
          onMouseLeave={() => setHoveredDay(null)}
          onClick={() => handleAppClick(app)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleAppClick(app)
            }
          }}
        >
          <div className="text-xs text-gray-600 font-medium">{day}</div>
          <div className="flex flex-col items-center gap-1">
            <div className="text-lg">{app.emoji}</div>
            <div className="text-xs font-medium text-black text-center leading-tight">{app.name}</div>
            <div className="text-xs bg-black text-white px-2 py-0.5 rounded-full">{app.tech}</div>
          </div>
        </button>
      )
    }

    return (
      <div
        key={day}
        className="bg-gray-100 border border-gray-300 rounded-lg p-3 h-24 flex items-start transition-all duration-200 hover:bg-gray-200"
      >
        <div className="text-xs text-gray-500">{day}</div>
      </div>
    )
  }

  const renderCalendar = () => {
    const days = []
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

    weekdays.forEach((weekday) => {
      days.push(
        <div key={weekday} className="text-center text-sm font-semibold text-gray-600 py-2">
          {weekday}
        </div>,
      )
    })

    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-24"></div>)
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(renderCalendarDay(day))
    }

    return days
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-black rounded-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-black">App A Day</h1>
                <p className="text-sm text-gray-600">Build. Ship. Repeat.</p>
              </div>
            </div>
            <button className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
              Start Challenge
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-6 text-balance">
            Showcasing creativity and execution, <span className="font-black">one small app at a time</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 text-pretty">
            Join the challenge to build one app every single day. Track your progress, showcase your skills, and prove
            your commitment to consistent growth.
          </p>
          <div className="flex flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-3 rounded-2xl font-medium hover:bg-gray-800 transition-colors flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Join the Challenge
            </button>
            <button className="border-2 border-black text-black px-8 py-3 rounded-2xl font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
              <Code className="w-5 h-5" />
              View Examples
            </button>
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4">{currentMonth} Progress</h3>
            <p className="text-gray-600">
              Each filled square represents a completed app. Click on any app to see details.
            </p>
          </div>

          <div className="grid grid-cols-7 gap-2 md:gap-4 max-w-4xl mx-auto">{renderCalendar()}</div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white border-2 border-black rounded"></div>
                <span>Completed App</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded"></div>
                <span>Upcoming Day</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-2xl font-bold text-black mb-2">4</h4>
              <p className="text-gray-600">Apps Completed</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-2xl font-bold text-black mb-2">1</h4>
              <p className="text-gray-600">Technologies Used</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-2xl font-bold text-black mb-2">4</h4>
              <p className="text-gray-600">Day Streak</p>
            </div>
          </div>
        </div>
      </section>

      {/* Motivation Section */}
      <section className="py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-3xl font-bold text-black mb-8">Why App A Day?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
              <h4 className="text-xl font-semibold text-black mb-3">Build Consistency</h4>
              <p className="text-gray-600">
                Daily practice creates lasting habits. Small, consistent efforts compound into remarkable skills over
                time.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border-2 border-gray-200">
              <h4 className="text-xl font-semibold text-black mb-3">Showcase Skills</h4>
              <p className="text-gray-600">
                Build a public portfolio that demonstrates your commitment, creativity, and technical growth to
                potential employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 bg-white rounded-lg">
                <Calendar className="w-5 h-5 text-black" />
              </div>
              <span className="font-semibold text-white">App A Day</span>
            </div>
            <div className="text-sm text-gray-300">© 2025 App A Day Challenge. Built with passion and consistency.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

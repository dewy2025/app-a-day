import React from 'react'

interface ContainerProps {
  children: React.ReactNode
  className?: string
}

export const Container: React.FC<ContainerProps> = ({ children, className = "" }) => {
  return (
    <div className={`min-h-screen bg-gray-100 py-8 px-4 ${className}`}>
      <div className="max-w-2xl mx-auto space-y-12">
        {children}
      </div>
    </div>
  )
}
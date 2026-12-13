import { useState } from 'react'
import { COVER_COLORS } from '../utils/constants'

interface AnimeCoverProps {
  title: string
  src?: string | null
}

function coverColor(title: string) {
  const sum = [...title].reduce((total, char) => total + char.charCodeAt(0), 0)
  return COVER_COLORS[sum % COVER_COLORS.length]
}

export default function AnimeCover({ title, src }: AnimeCoverProps) {
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return <img src={src} alt="" onError={() => setFailed(true)} className="h-14 w-10 rounded object-cover" />
  }

  return (
    <div
      className="flex h-14 w-10 items-center justify-center rounded text-sm font-bold text-white"
      style={{ backgroundColor: coverColor(title) }}
    >
      {title[0]?.toUpperCase()}
    </div>
  )
}

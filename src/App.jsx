import React, { useState, useRef, useEffect } from 'react'
import EditorSidebar from './components/EditorSidebar'
import CardPreview from './components/CardPreview'
import ExportButtons from './components/ExportButtons'

export default function App() {
  const [page, setPage] = useState('main')
  const [cardData, setCardData] = useState({
    main: { bride: 'Bride Name', groom: 'Groom Name', date: '01 Jan 2025', venue: 'Wedding Venue', message: 'You are cordially invited!' },
    photo: { bridePhoto: null, groomPhoto: null, logo: null },
    venue: { venueDetails: 'Wedding Venue\n123 Street, City', mapLink: '' },
    thankyou: { message: 'Thank you for joining our celebration!' },
    schedule: { items: ['Sangeet - 6:00 PM', 'Wedding - 8:00 PM'] },
    rsvp: { email: '', phone: '' },
    gallery: { images: [] },
    countdown: { date: '2025-01-01T00:00' },
    qr: { link: '' },
    music: { file: null, autoplay: false },
    social: { facebook: '', instagram: '', twitter: '' },
    quote: { text: '“Two souls, one heart.”' },
    theme: { darkMode: false },
    design: { template: 'Classic', bgImage: null, fontFamily: 'serif', fontSize: 20, textColor: '#333333', borderStyle: 'gold' }
  })

  const previewRef = useRef(null)
  const CARD_WIDTH = 600
  const CARD_HEIGHT = 800
  const [scale, setScale] = useState(1)

  const updateScale = () => {
    if (!previewRef.current) return
    const { clientWidth, clientHeight } = previewRef.current
    const scaleWidth = clientWidth / CARD_WIDTH
    const scaleHeight = clientHeight / CARD_HEIGHT
    setScale(Math.min(scaleWidth, scaleHeight, 1))
  }

  useEffect(() => {
    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 p-4 overflow-auto bg-white border-r">
        <h2 className="text-xl font-bold mb-3">Edit Wedding Card</h2>
        <EditorSidebar
          page={page}
          setPage={setPage}
          cardData={cardData}
          setCardData={setCardData}
        />
      </div>

      {/* Preview Section */}
      <div className="flex-1 p-6 flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 mb-4 w-full">
          <ExportButtons previewRef={previewRef} cardData={cardData} />
          <div className="ml-auto text-sm text-gray-500">Live preview — {page}</div>
        </div>

        {/* Card Preview */}
        <div
          ref={previewRef}
          className="flex-1 flex justify-center items-center overflow-hidden"
        >
          <div
            style={{
              width: CARD_WIDTH + 'px',
              height: CARD_HEIGHT + 'px',
              transform: `scale(${scale})`,
              transformOrigin: 'center center', // Fix top cut issue
            }}
          >
            <CardPreview page={page} cardData={cardData} />
          </div>
        </div>
      </div>
    </div>
  )
}

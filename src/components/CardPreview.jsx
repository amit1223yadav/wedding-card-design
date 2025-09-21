import React from 'react'

function TextBlock({children, size, color, family, className=''}) {
  const familyClass = family === 'serif' ? 'font-serif' : family === 'cursive' ? 'font-handwritten' : 'font-sans'
  return <div className={`${familyClass} ${className}`} style={{fontSize: size + 'px', color: color}}>{children}</div>
}

export default function CardPreview({page, cardData}) {
  const design = cardData.design || {}

  // Background
  const styleBg = design.bgImage
    ? { backgroundImage: `url(${design.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {}

  // Template Styles
  const templateStyles = {
    Classic: { backgroundColor: '#fff', border: '6px solid #b47814' },
    Floral: { backgroundColor: '#fff0f5', border: '6px dashed #e75480' },
    Modern: { backgroundColor: '#f9f9f9', border: '4px solid #333' },
    Royal: { backgroundColor: '#fdf5e6', border: '8px double #8b0000' }
  }

  // Border Style
  const borderStyles = {
    gold: '6px solid gold',
    silver: '6px solid silver',
    floral: '8px dotted pink',
    none: 'none'
  }

  const appliedTemplate = templateStyles[design.template] || {}
  const appliedBorder = borderStyles[design.borderStyle] || appliedTemplate.border

  const innerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    height: '100%',
    padding: '24px'
  }

  return (
    <div
      className={`w-full h-full rounded-lg relative shadow-lg ${cardData.theme?.darkMode ? 'bg-gray-900 text-white' : ''}`}
      style={{ ...styleBg, ...appliedTemplate, border: appliedBorder }}
    >
      <div style={innerStyle} className="backdrop-blur-sm bg-white/60 rounded-lg p-6 overflow-hidden">
        {/* Main Page */}
        {page === 'main' && (
          <div>
            <TextBlock size={28} color={design.textColor} family={design.fontFamily} className="font-bold mb-4">
              {cardData.main.bride} <span className="mx-2">❤</span> {cardData.main.groom}
            </TextBlock>
            <TextBlock size={design.fontSize} color={design.textColor} family={design.fontFamily} className="mb-2">
              {cardData.main.date}
            </TextBlock>
            <TextBlock size={Math.max(14, design.fontSize-4)} color={design.textColor} family={design.fontFamily} className="mb-4">
              {cardData.main.venue}
            </TextBlock>
            <TextBlock size={Math.max(12, design.fontSize-6)} color={design.textColor} family={design.fontFamily}>
              {cardData.main.message}
            </TextBlock>
          </div>
        )}

        {/* Photo Page */}
        {page === 'photo' && (
          <div className="flex flex-col items-center">
            <div className="flex gap-4 mb-4">
              {cardData.photo.bridePhoto
                ? <img src={cardData.photo.bridePhoto} alt="bride" className="w-36 h-36 object-cover rounded-full border-4 border-white shadow" />
                : <div className="w-36 h-36 rounded-full bg-gray-200 flex items-center justify-center">Bride</div>}
              {cardData.photo.groomPhoto
                ? <img src={cardData.photo.groomPhoto} alt="groom" className="w-36 h-36 object-cover rounded-full border-4 border-white shadow" />
                : <div className="w-36 h-36 rounded-full bg-gray-200 flex items-center justify-center">Groom</div>}
            </div>
            {cardData.photo.logo && <img src={cardData.photo.logo} alt="logo" className="w-24 h-24 object-contain mb-2" />}
            <div className="text-sm" style={{color: design.textColor}}>{cardData.main.message}</div>
          </div>
        )}

        {/* Venue Page */}
        {page === 'venue' && (
          <div>
            <div className="text-2xl font-semibold mb-3" style={{color: design.textColor}}>{cardData.main.venue}</div>
            <pre className="whitespace-pre-wrap mb-2" style={{color: design.textColor}}>{cardData.venue.venueDetails}</pre>
            {cardData.venue.mapLink && (
              <a href={cardData.venue.mapLink} target="_blank" rel="noreferrer" className="text-blue-600 underline">View Map</a>
            )}
          </div>
        )}

        {/* Thank You Page */}
        {page === 'thankyou' && (
          <div>
            <div className="text-3xl font-bold mb-3" style={{color: design.textColor}}>{cardData.thankyou.message}</div>
          </div>
        )}

        {/* Schedule Page */}
        {page === 'schedule' && (
          <div>
            <div className="text-xl font-semibold mb-3" style={{color: design.textColor}}>Event Schedule</div>
            <ul className="list-disc pl-5 text-left">
              {cardData.schedule.items.map((it,idx)=> <li key={idx} style={{color: design.textColor}}>{it}</li>)}
            </ul>
          </div>
        )}

        {/* RSVP Page */}
        {page === 'rsvp' && (
          <div>
            <h2 className="text-xl font-semibold mb-2">RSVP</h2>
            <p>Email: {cardData.rsvp.email}</p>
            <p>Phone: {cardData.rsvp.phone}</p>
          </div>
        )}

        {/* Gallery Page */}
        {page === 'gallery' && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Gallery</h2>
            <div className="grid grid-cols-3 gap-2">
              {cardData.gallery.images.map((img, idx)=>(
                <img key={idx} src={img} alt="gallery" className="w-full h-20 object-cover rounded" />
              ))}
            </div>
          </div>
        )}

        {/* Countdown Page */}
        {page === 'countdown' && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Countdown</h2>
            <p>{cardData.countdown.date}</p>
          </div>
        )}

        {/* QR Code Page */}
        {page === 'qr' && cardData.qr.link && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Scan QR</h2>
            {/* For simplicity, we just display link, QR rendering can be added with 'qrcode.react' */}
            <a href={cardData.qr.link} target="_blank" rel="noreferrer" className="text-blue-600 underline">
              {cardData.qr.link}
            </a>
          </div>
        )}

        {/* Music Page */}
        {page === 'music' && cardData.music.file && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Background Music</h2>
            <audio controls autoPlay={cardData.music.autoplay}>
              <source src={cardData.music.file} />
            </audio>
          </div>
        )}

        {/* Social Links */}
        {page === 'social' && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Follow Us</h2>
            <div className="flex flex-col gap-1">
              {cardData.social.facebook && <a href={cardData.social.facebook} target="_blank" rel="noreferrer" className="text-blue-600 underline">Facebook</a>}
              {cardData.social.instagram && <a href={cardData.social.instagram} target="_blank" rel="noreferrer" className="text-pink-600 underline">Instagram</a>}
              {cardData.social.twitter && <a href={cardData.social.twitter} target="_blank" rel="noreferrer" className="text-sky-600 underline">Twitter</a>}
            </div>
          </div>
        )}

        {/* Quote Page */}
        {page === 'quote' && (
          <div>
            <blockquote className="italic text-lg">“{cardData.quote.text}”</blockquote>
          </div>
        )}
      </div>
    </div>
  )
}

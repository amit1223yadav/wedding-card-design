import React from 'react'

function FileInput({label, onChange}) {
  return (
    <div className="mb-3">
      <label className="block text-sm text-gray-700 mb-1">{label}</label>
      <input type="file" accept="image/*" onChange={onChange} className="w-full text-sm" />
    </div>
  )
}

export default function EditorSidebar({page, setPage, cardData, setCardData}){
  const handleMainChange = (key) => (e) => {
    setCardData(prev => ({...prev, main: {...prev.main, [key]: e.target.value}}))
  }
  const handleDesign = (key) => (e) => {
    const val = e.target ? e.target.value : e
    setCardData(prev => ({...prev, design: {...prev.design, [key]: val}}))
  }
  const handleFile = (targetPath) => (e) => {
    const file = e.target.files[0]
    if(!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setCardData(prev => {
        const copy = {...prev}
        const parts = targetPath.split('.')
        let cur = copy
        for(let i=0;i<parts.length-1;i++) cur = cur[parts[i]]
        cur[parts[parts.length-1]] = reader.result
        return copy
      })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div>
      {/* Page Selector */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Select Page</label>
        <select value={page} onChange={e=>setPage(e.target.value)} className="w-full p-2 border rounded">
          <option value="main">Main Card</option>
          <option value="photo">Upload Photos</option>
          <option value="venue">Venue Page</option>
          <option value="thankyou">Thank You Page</option>
          <option value="schedule">Schedule Page</option>
          <option value="rsvp">RSVP</option>
          <option value="gallery">Gallery</option>
          <option value="countdown">Countdown</option>
          <option value="qr">QR Code</option>
          <option value="music">Music</option>
          <option value="social">Social Links</option>
          <option value="quote">Quote</option>
          <option value="theme">Theme</option>
        </select>
      </div>

      {/* Main Page */}
      {page === 'main' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Bride Name</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.main.bride} onChange={handleMainChange('bride')} />
          <label className="block text-sm text-gray-700 mb-1">Groom Name</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.main.groom} onChange={handleMainChange('groom')} />
          <label className="block text-sm text-gray-700 mb-1">Date</label>
          <input type="date" className="w-full p-2 mb-3 border rounded" value={cardData.main.date} onChange={handleMainChange('date')} />
          <label className="block text-sm text-gray-700 mb-1">Venue</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.main.venue} onChange={handleMainChange('venue')} />
          <label className="block text-sm text-gray-700 mb-1">Message</label>
          <textarea className="w-full p-2 mb-3 border rounded" value={cardData.main.message} onChange={handleMainChange('message')} />
        </>
      )}

      {/* Photo Page */}
      {page === 'photo' && (
        <>
          <FileInput label="Bride Photo" onChange={handleFile('photo.bridePhoto')} />
          <FileInput label="Groom Photo" onChange={handleFile('photo.groomPhoto')} />
          <FileInput label="Logo / Family Symbol" onChange={handleFile('photo.logo')} />
        </>
      )}

      {/* Venue Page */}
      {page === 'venue' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Venue Details</label>
          <textarea className="w-full p-2 mb-3 border rounded" value={cardData.venue.venueDetails} onChange={(e)=>setCardData(prev=>({...prev, venue:{...prev.venue, venueDetails: e.target.value}}))} />
          <label className="block text-sm text-gray-700 mb-1">Map Link (optional)</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.venue.mapLink} onChange={(e)=>setCardData(prev=>({...prev, venue:{...prev.venue, mapLink: e.target.value}}))} />
        </>
      )}

      {/* Thank You Page */}
      {page === 'thankyou' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Thank You Message</label>
          <textarea className="w-full p-2 mb-3 border rounded" value={cardData.thankyou.message} onChange={(e)=>setCardData(prev=>({...prev, thankyou:{...prev.thankyou, message: e.target.value}}))} />
        </>
      )}

      {/* Schedule Page */}
      {page === 'schedule' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Schedule Items (one per line)</label>
          <textarea className="w-full p-2 mb-3 border rounded" value={cardData.schedule.items.join('\n')} onChange={(e)=>setCardData(prev=>({...prev, schedule:{items: e.target.value.split('\n')}}))} />
        </>
      )}

      {/* RSVP */}
      {page === 'rsvp' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">RSVP Email</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.rsvp.email} onChange={(e)=>setCardData(prev=>({...prev, rsvp:{...prev.rsvp, email: e.target.value}}))} />
          <label className="block text-sm text-gray-700 mb-1">Phone</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.rsvp.phone} onChange={(e)=>setCardData(prev=>({...prev, rsvp:{...prev.rsvp, phone: e.target.value}}))} />
        </>
      )}

      {/* Gallery */}
      {page === 'gallery' && (
        <>
          <FileInput label="Add Gallery Image" onChange={(e)=>{
            const file = e.target.files[0]
            if(!file) return
            const reader = new FileReader()
            reader.onload = () => {
              setCardData(prev=>({...prev, gallery:{images:[...prev.gallery.images, reader.result]}}))
            }
            reader.readAsDataURL(file)
          }} />
          <div className="grid grid-cols-3 gap-2">
            {cardData.gallery.images.map((img, idx)=>(
              <img key={idx} src={img} alt="gallery" className="w-full h-16 object-cover rounded" />
            ))}
          </div>
        </>
      )}

      {/* Countdown */}
      {page === 'countdown' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Event Date</label>
          <input type="datetime-local" className="w-full p-2 mb-3 border rounded" value={cardData.countdown.date} onChange={(e)=>setCardData(prev=>({...prev, countdown:{date: e.target.value}}))} />
        </>
      )}

      {/* QR Code */}
      {page === 'qr' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">QR Link</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.qr.link} onChange={(e)=>setCardData(prev=>({...prev, qr:{link: e.target.value}}))} />
        </>
      )}

      {/* Music */}
      {page === 'music' && (
        <>
          <FileInput label="Upload Background Music" onChange={handleFile('music.file')} />
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={cardData.music.autoplay} onChange={(e)=>setCardData(prev=>({...prev, music:{...prev.music, autoplay: e.target.checked}}))} />
            Autoplay
          </label>
        </>
      )}

      {/* Social Links */}
      {page === 'social' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Facebook</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.social.facebook} onChange={(e)=>setCardData(prev=>({...prev, social:{...prev.social, facebook: e.target.value}}))} />
          <label className="block text-sm text-gray-700 mb-1">Instagram</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.social.instagram} onChange={(e)=>setCardData(prev=>({...prev, social:{...prev.social, instagram: e.target.value}}))} />
          <label className="block text-sm text-gray-700 mb-1">Twitter</label>
          <input className="w-full p-2 mb-3 border rounded" value={cardData.social.twitter} onChange={(e)=>setCardData(prev=>({...prev, social:{...prev.social, twitter: e.target.value}}))} />
        </>
      )}

      {/* Quote */}
      {page === 'quote' && (
        <>
          <label className="block text-sm text-gray-700 mb-1">Quote</label>
          <textarea className="w-full p-2 mb-3 border rounded" value={cardData.quote.text} onChange={(e)=>setCardData(prev=>({...prev, quote:{text: e.target.value}}))} />
        </>
      )}

      {/* Theme */}
      {page === 'theme' && (
        <>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={cardData.theme.darkMode} onChange={(e)=>setCardData(prev=>({...prev, theme:{darkMode: e.target.checked}}))} />
            Enable Dark Mode
          </label>
        </>
      )}

      {/* Design Options */}
      <hr className="my-3" />
      <h3 className="font-semibold mb-2">Design Options</h3>

      <label className="block text-sm text-gray-700 mb-1">Template</label>
      <select className="w-full p-2 mb-3 border rounded" value={cardData.design.template} onChange={handleDesign('template')}>
        <option>Classic</option><option>Floral</option><option>Modern</option><option>Royal</option>
      </select>

      <label className="block text-sm text-gray-700 mb-1">Font Family</label>
      <select className="w-full p-2 mb-3 border rounded" value={cardData.design.fontFamily} onChange={handleDesign('fontFamily')}>
        <option value="serif">Serif</option>
        <option value="sans">Sans</option>
        <option value="cursive">Cursive</option>
      </select>

      <label className="block text-sm text-gray-700 mb-1">Font Size</label>
      <input type="range" min="12" max="40" value={cardData.design.fontSize} onChange={handleDesign('fontSize')} className="w-full mb-3" />

      <label className="block text-sm text-gray-700 mb-1">Text Color</label>
      <input type="color" value={cardData.design.textColor} onChange={handleDesign('textColor')} className="w-full mb-3 h-10" />

      <FileInput label="Background Image (optional)" onChange={handleFile('design.bgImage')} />

      <label className="block text-sm text-gray-700 mb-1">Border Style</label>
      <select className="w-full p-2 mb-3 border rounded" value={cardData.design.borderStyle} onChange={handleDesign('borderStyle')}>
        <option value="gold">Gold</option>
        <option value="silver">Silver</option>
        <option value="floral">Floral</option>
        <option value="none">None</option>
      </select>

      <div className="text-xs text-gray-500 mt-2">
        Tip: Upload background and images to personalize. Use templates for quick styles.
      </div>
    </div>
  )
}

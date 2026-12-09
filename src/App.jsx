
import { useRef, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { doc, getDoc } from 'firebase/firestore'

import Envelope from './components/Envelope'
import WeddingPage from './components/WeddingPage'
import AdminPage from './components/AdminPage'
import { db } from './firebase'

function WeddingApp() {
  const [showWedding, setShowWedding] = useState(false)
  const [guestName, setGuestName] = useState('')
  const [loadingGuest, setLoadingGuest] = useState(true)
  const [guestError, setGuestError] = useState('')

  const audioRef = useRef(null)

  // Lấy tên khách mời từ Firebase
  useEffect(() => {
    let cancelled = false

    const loadGuest = async () => {
      try {
        const params = new URLSearchParams(
          window.location.search
        )

        const guestId = params.get('guest')

        // Trang thiệp cưới thông thường
        if (!guestId) {
          if (!cancelled) setGuestName('Quý khách')
          return
        }

        // Kiểm tra định dạng ID
        if (!/^[a-zA-Z0-9]{20}$/.test(guestId)) {
          if (!cancelled) {
            setGuestError('Đường dẫn thiệp không hợp lệ.')
          }
          return
        }

        const guestRef = doc(db, 'guests', guestId)
        const guestSnap = await getDoc(guestRef)

        if (cancelled) return

        if (guestSnap.exists()) {
          setGuestName(guestSnap.data().name)
        } else {
          setGuestError(
            'Thiệp mời không tồn tại hoặc đã bị thu hồi.'
          )
        }

      } catch (error) {
        console.error(error)

        if (!cancelled) {
          setGuestError(
            'Không thể tải thông tin thiệp mời. Vui lòng thử lại.'
          )
        }

      } finally {
        if (!cancelled) {
          setLoadingGuest(false)
        }
      }
    }

    loadGuest()

    return () => {
      cancelled = true
    }
  }, [])

  // Giữ nguyên chức năng phát nhạc
  const handleMusic = () => {
    const audio = audioRef.current

    if (audio) {
      audio.volume = 0.4

      audio.play().catch((error) => {
        console.log('Không thể phát nhạc:', error)
      })
    }
  }

  // Đang tải thông tin khách mời
  if (loadingGuest) {
    return (
      <div className="min-h-screen bg-[#26070d] flex flex-col items-center justify-center text-[#e9ce93]">

        <span className="text-5xl animate-pulse">
          囍
        </span>

        <p className="mt-5 text-sm tracking-widest">
          ĐANG CHUẨN BỊ THIỆP MỜI
        </p>

      </div>
    )
  }

  // Link không hợp lệ hoặc đã bị xóa
  if (guestError) {
    return (
      <div className="min-h-screen bg-[#26070d] flex flex-col items-center justify-center text-[#e9ce93] text-center px-6">

        <span className="text-5xl mb-6">囍</span>

        <p>{guestError}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 border border-[#e9ce93] px-5 py-3 rounded-lg"
        >
          Thử lại
        </button>

      </div>
    )
  }

  return (
    <>
      {/* Nhạc nền */}
      <audio
        ref={audioRef}
        src="/music/piano.mp3"
        loop
        preload="auto"
      />

      <AnimatePresence mode="wait">

        {!showWedding ? (

          <motion.div
            key="envelope"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.15,
              filter: 'blur(10px)',
            }}
            transition={{ duration: 0.8 }}
          >
            <Envelope
            guestName={guestName}
              onOpen={handleMusic}
              onComplete={() => setShowWedding(true)}
            />
          </motion.div>

        ) : (

          <motion.div
            key="wedding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <WeddingPage guestName={guestName} />
          </motion.div>

        )}

      </AnimatePresence>
    </>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '')

  if (path === '/admin') {
    return <AdminPage />
  }

  return <WeddingApp />
}

export default App

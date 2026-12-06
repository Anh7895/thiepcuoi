
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import Envelope from './components/Envelope'
import WeddingPage from './components/WeddingPage'

function App() {
  const [showWedding, setShowWedding] = useState(false)
  const audioRef = useRef(null)

  // Phát nhạc khi khách nhấn mở thiệp
  const handleMusic = () => {
    const audio = audioRef.current

    if (audio) {
      audio.volume = 0.4
      audio.play().catch((error) => {
        console.log('Không thể phát nhạc:', error)
      })
    }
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

      {/* Chuyển cảnh */}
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
            <WeddingPage />
          </motion.div>
        )}

      </AnimatePresence>
    </>
  )
}

export default App

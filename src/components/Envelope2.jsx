
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Sparkles } from 'lucide-react'

function Envelope({ onOpen, onComplete, guestName = 'Quý khách'}) {
  const [opened, setOpened] = useState(false)

  // Tạo cánh hoa
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 6,
        duration: 6 + Math.random() * 5,
        size: 12 + Math.random() * 12,
      })),
    []
  )

  // Xử lý mở phong bì
  const handleOpen = () => {
    if (opened) return

    setOpened(true)

    // Phát nhạc
    onOpen?.()

    // Chuyển sang trang thiệp sau khi nắp mở
   onComplete?.();
  }

  return (
    <div className="
  relative
  min-h-[100dvh] md:min-h-screen
  bg-[#26070d]
  flex
  flex-col
  items-center
  justify-center
  overflow-hidden
  px-4
  py-3
  md:py-0
">

      {/* Ánh sáng trang trí */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(120,20,40,0.22),_transparent_65%)]" />

      
{/* Tiêu đề và tên khách mời */}
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="relative z-10 text-center mb-2 md:mb-8 px-4 w-full max-w-[600px]"
>
  <Sparkles
    className="hidden md:block mx-auto text-[#e5c477] mb-5"
    size={34}
  />

  <p className="hidden md:block text-[#d8b66d] tracking-[0.5em] text-xs">
    WEDDING INVITATION
  </p>

  {/* Kính mời và tên khách mời từ Firebase */}
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.5 }}
    className="mt-0 md:mt-6"
  >
    <p className="text-[#e9ce93] text-xs sm:text-sm tracking-[0.25em]">
      TRÂN TRỌNG KÍNH MỜI
    </p>

    {/* Tên khách mời */}
    <h2
      className="
        mt-1 md:mt-3
        font-serif
        italic
        text-2xl
        sm:text-3xl
        md:text-4xl
        text-[#ffe6ad]
        leading-snug
        break-words
        drop-shadow-lg
      "
    >
      {guestName}
    </h2>

    {/* Hoa văn trang trí */}
    <div className="flex items-center justify-center gap-3 mt-1 md:mt-4">
      <span className="w-14 h-px bg-[#d6b36b]/60" />

      <span className="text-[#e5c477] text-lg">
        ❀
      </span>

      <span className="w-14 h-px bg-[#d6b36b]/60" />
    </div>

  </motion.div>
</motion.div>


      {/* Cánh hoa */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute top-[-30px] text-[#d99a9f]"
            style={{
              left: petal.left,
              fontSize: petal.size,
            }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, 35, -25, 20, 0],
              rotate: [0, 150, 300, 450],
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            ❀
          </motion.div>
        ))}
      </div>

{/* Hai ảnh trang trí hai bên phong bì */}

{/* Cô dâu bên trái */}
<motion.img
  src="/images/bride.png"
  alt="Cô dâu"
  initial={{ opacity: 0, x: -50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1.2, delay: 0.4 }}
  className="
  hidden md:block
    absolute
    left-[1%] sm:left-[5%] lg:left-[12%]
    top-1/2
    -translate-y-1/2
    w-[25vw] sm:w-[22vw] lg:w-[230px]
    max-w-[250px]
    object-contain
    z-[5]
    pointer-events-none
    drop-shadow-xl
  "
/>

{/* Chú rể bên phải */}
<div className="
hidden md:block
  absolute
  right-[1%] sm:right-[5%] lg:right-[12%]
  top-[40%]
  -translate-y-1/2
  w-[350px] h-[450px]
  rounded-full
  bg-gradient-to-b
  from-amber-100/20
  via-rose-200/10
  to-transparent
  blur-3xl
  z-[4]
  pointer-events-none
" />
<motion.img
  src="/images/groom.png"
  alt="Chú rể"
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1.2, delay: 0.6 }}
  className="
    hidden md:block
    absolute
    right-[10%] sm:right-[10%] lg:right-[5%]
    top-1/2
    -translate-y-2/3
    w-[50vw] sm:w-[50vw] lg:w-[500px]
max-w-[500px]
    object-contain
    z-[5]
    pointer-events-none
  drop-shadow-[0_8px_25px_rgba(80,0,0,0.25)]
  brightness-[0.96]
  saturate-[0.9]
  "
/>

{/* Cô dâu và chú rể - Chỉ hiển thị trên mobile */}
<div
  className="
    md:hidden
    relative
    z-[5]
    flex
    items-end
    justify-center
    w-full
    max-w-[360px]
    mx-auto
    gap-3
    mb-2
    pointer-events-none
  "
>
  {/* Cô dâu */}
  <motion.img
    src="/images/bride.png"
    alt="Cô dâu"
    initial={{
      opacity: 0,
      x: -25
    }}
    animate={{
      opacity: 1,
      x: 0
    }}
    transition={{
      duration: 1.2,
      delay: 0.4
    }}
    className="
      w-[42%]
      h-[min(24dvh,160px)]
      object-contain
      object-bottom
      drop-shadow-xl
    "
  />

  {/* Chú rể */}
  <motion.img
    src="/images/groom.png"
    alt="Chú rể"
    initial={{
      opacity: 0,
      x: 25
    }}
    animate={{
      opacity: 1,
      x: 0
    }}
    transition={{
      duration: 1.2,
      delay: 0.6
    }}
    className="
      w-[48%]
      h-[min(24dvh,160px)]
      object-contain
      object-bottom
      drop-shadow-xl
      brightness-[0.96]
      saturate-[0.9]
    "
  />
</div>

      {/* Phong bì */}
      <motion.div
        className="relative z-10 w-full max-w-[min(340px,48dvh)] md:max-w-[460px]"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
        style={{ perspective: '1200px' }}
      >
        <div className="relative w-full aspect-[1.5/1]">

          {/* Bóng đổ */}
          <div className="absolute inset-2 top-5 rounded-xl bg-black/50 blur-2xl" />

          {/* Thân phong bì */}
          <div
            className="absolute inset-0 rounded-xl border-2 border-[#d6b36b] overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #97172f, #710c20)',
              boxShadow: '0 15px 50px rgba(0,0,0,0.4)',
            }}
          >

            {/* Hoa văn viền */}
            <div className="absolute inset-[7px] border border-[#e3c47e]/50 rounded-lg pointer-events-none z-[8]" />

            <div className="absolute inset-[12px] border border-[#e3c47e]/20 rounded-lg pointer-events-none z-[8]" />

            {/* Họa tiết nền */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
              <span className="text-[#f1dba8] text-8xl">❀</span>
            </div>

            {/* Thiệp nằm cố định bên trong */}
            <div
              className="absolute left-[10%] top-[3%] w-[80%] h-[72%] rounded-sm"
              style={{
                zIndex: 1,
                background: 'linear-gradient(145deg, #fffaf0, #f3e5c9)',
                border: '1px solid #d6b36b',
                boxShadow: '0 3px 12px rgba(0,0,0,0.2)',
              }}
            >
              <div className="absolute inset-2 border border-[#c5a05b]" />

              <div className="absolute inset-4 flex flex-col items-center justify-start pt-5 text-center">
                <p className="text-[#a77e38] text-[9px] tracking-[0.3em]">
                  WEDDING INVITATION
                </p>

                <span className="text-[#a72b3c] text-3xl mt-2">
                  囍
                </span>

                <p className="text-[#8a2434] font-serif text-lg mt-1">
                  Save The Date
                </p>

                <div className="w-12 h-px bg-[#c5a05b] my-3" />

                <p className="text-[#a77e38] text-[9px] tracking-widest">
                  TRÂN TRỌNG KÍNH MỜI
                </p>
              </div>

              {/* Hoa văn bốn góc */}
              <span className="absolute top-2 left-3 text-[#bd9a55] text-xs">❀</span>
              <span className="absolute top-2 right-3 text-[#bd9a55] text-xs">❀</span>
              <span className="absolute bottom-2 left-3 text-[#bd9a55] text-xs">❀</span>
              <span className="absolute bottom-2 right-3 text-[#bd9a55] text-xs">❀</span>
            </div>

           {/* Cánh phong bì phía dưới - che kín thiệp */}
<div
  className="absolute inset-0 pointer-events-none"
  style={{
    clipPath: 'polygon(0 0%, 0% 0%, 100% 45%, 100% 100%, 0 100%)',
    background: 'linear-gradient(135deg, #8b1029, #720b20)',
    zIndex: 3,
  }}
/>

            {/* Cánh trái */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: 'polygon(0 0, 50% 50%, 0 100%)',
                background: 'linear-gradient(135deg, #a31b38, #84112c)',
                zIndex: 4,
              }}
            />

            {/* Cánh phải */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)',
                background: 'linear-gradient(225deg, #a31b38, #84112c)',
                zIndex: 4,
              }}
            />

            {/* Nắp phong bì mở 3D */}
            <motion.div
              className="absolute inset-0"
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: 5,
              }}
              animate={{
                
              }}
              transition={{
                duration: 1.4,
                ease: [0.7, 0, 0.3, 1],
              }}
            >
              {/* Mặt ngoài nắp */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                  background: 'linear-gradient(135deg, #b52b45, #790d22)',
                  borderTop: '2px solid #e0bd75',
                  backfaceVisibility: 'hidden',
                }}
              >
                <div className="absolute top-5 left-0 right-0 text-center text-[#e5c477] text-4xl">
                  ❀
                </div>
              </div>

              {/* Mặt trong nắp */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
                  background: '#741025',
                  transform: 'rotateX(180deg)',
                  backfaceVisibility: 'hidden',
                }}
              />
            </motion.div>

            {/* Con dấu Song Hỷ - nút mở phong bì */}
            {/* Con dấu Song Hỷ - nút hiển thị thiệp */}
<AnimatePresence>
  {!opened && (
    <motion.button
      type="button"
      aria-label="Nhấn chữ Hỷ để mở thiệp"
      onClick={handleOpen}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[68px] h-[68px] rounded-full bg-gradient-to-br from-[#c94b4b] via-[#9e2637] to-[#59101d] border-2 border-[#e9c77d] shadow-xl flex items-center justify-center cursor-pointer"
      style={{ zIndex: 10 }}
    >
      <div className="w-[52px] h-[52px] rounded-full border border-[#e9c77d] flex items-center justify-center">
        <span className="text-[#ffe6ad] text-3xl">囍</span>
      </div>
    </motion.button>
  )}
</AnimatePresence>

          </div>
        </div>
      </motion.div>

      {/* Hướng dẫn */}
      <motion.div
        animate={{
          opacity: opened ? 0 : [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="relative z-10 text-center mt-2 md:mt-10"
      >
        <p className="text-[#e5c477] text-xs tracking-[0.2em]">
          CHẠM VÀO CHỮ HỶ ĐỂ MỞ THIỆP
        </p>
      </motion.div>

      {/* Chân trang */}
      <p className="relative z-10 text-[#d8b66d]/60 text-xs tracking-widest mt-2 md:mt-7">
        Quang Anh & Khánh Linh
      </p>

    </div>
  )
}

export default Envelope

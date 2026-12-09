
import { motion } from 'motion/react'
import WeddingEvent from './WeddingEvent'
import { Heart, CalendarDays, MapPin } from 'lucide-react'

function WeddingPage({ guestName = 'Quý khách' }) {
  return (
    <motion.main
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className="min-h-screen bg-[#fff8ed] text-[#64182a]"
    >
      {/* Ảnh bìa */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">

        <img
          src="/images/couple.jpg"
          alt="Ảnh cưới cô dâu chú rể"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />

        <div className="absolute inset-0 bg-[#28070e]/65" />

        <div className="relative z-10 px-5 py-10 text-white">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="tracking-[0.5em] text-sm text-[#e9ce93] mb-8"
          >
            WEDDING INVITATION
          </motion.p>

          <h1 className="font-serif text-5xl md:text-7xl mb-5">
            Cô dâu
          </h1>

          <div className="text-4xl text-[#e9ce93] mb-5">
            &
          </div>

          <h1 className="font-serif text-5xl md:text-7xl mb-10">
            Chú rể
          </h1>

          <div className="w-24 h-px bg-[#d9b76e] mx-auto mb-8" />

          <p className="tracking-[0.3em] text-[#f1dba8]">
            TRÂN TRỌNG KÍNH MỜI
          </p>

          {/* TÊN KHÁCH MỜI TỪ FIREBASE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.7,
            }}
            className="mt-6 mb-6"
          >

            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-12 h-px bg-[#d9b76e]" />

              <Heart
                size={14}
                className="text-[#e9ce93]"
              />

              <span className="w-12 h-px bg-[#d9b76e]" />
            </div>

            <h2 className="
              font-serif
              italic
              text-3xl
              sm:text-4xl
              md:text-5xl
              text-[#ffe6ad]
              leading-snug
              break-words
              max-w-2xl
              mx-auto
              drop-shadow-lg
            ">
              {guestName}
            </h2>

            <div className="w-36 h-px bg-gradient-to-r from-transparent via-[#d9b76e] to-transparent mx-auto mt-4" />

          </motion.div>

          <p className="mt-5 text-sm tracking-widest">
            ĐẾN DỰ LỄ THÀNH HÔN CỦA CHÚNG TÔI
          </p>

          <div className="mt-10 flex justify-center gap-2 items-center">
            <CalendarDays size={18} />
            <span>NGÀY CƯỚI - 2027</span>
          </div>

          <div className="mt-4 flex justify-center gap-2 items-center">
            <MapPin size={18} />
            <span>ĐỊA ĐIỂM TỔ CHỨC</span>
          </div>

          <Heart className="mx-auto mt-10 text-[#e9ce93]" />

        </div>
      </section>

      {/* Lời chào */}
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">

        <p className="text-[#bd9b57] tracking-[0.4em] text-sm mb-6">
          OUR WEDDING DAY
        </p>

        <h2 className="font-serif text-4xl mb-8">
          Một hành trình, một tình yêu
        </h2>

        <p className="text-[#80515a] leading-8">
          Chúng tôi rất hạnh phúc khi được chia sẻ
          khoảnh khắc đặc biệt này cùng gia đình,
          người thân và bạn bè.
          Sự hiện diện của bạn là niềm vinh hạnh
          đối với chúng tôi.
        </p>

      </section>
{/* Thông tin tiệc cưới */}
      <WeddingEvent />
    </motion.main>
  )
}

export default WeddingPage
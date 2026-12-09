import { motion } from 'motion/react'
import { Heart } from 'lucide-react'

// Thay các thông tin minh họa bằng ngày giờ và địa điểm chính thức.
const EVENT = {
  year: 2027,
  month: 1,
  day: 3,
  welcome: '17:30',
  start: '18:00',
  end: '21:00',
  lunarDate: '', // Điền ngày âm lịch đã xác nhận, nếu có.
  location: '',
  title: 'Tiệc cưới Quang Anh & Khánh Linh',
}
const weekdays = ['CHỦ NHẬT', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU', 'THỨ BẢY']
const pad = (n) => String(n).padStart(2, '0')



function downloadCalendar(event) {
  const date = `${event.year}${pad(event.month)}${pad(event.day)}`
  const escape = (value) => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  // Chuyển giờ Việt Nam (UTC+7) thành UTC.
  const utc = (value) => new Date(`${event.year}-${pad(event.month)}-${pad(event.day)}T${value}:00+07:00`).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const contents = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//VI', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', `UID:wedding-${date}@wedding-quanganh-khanhlinh.web.app`, `DTSTAMP:${stamp}`,
    `DTSTART:${utc(event.start)}`, `DTEND:${utc(event.end)}`,
    `SUMMARY:${escape(event.title)}`, `LOCATION:${escape(event.location)}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ]
  const url = URL.createObjectURL(new Blob([contents.join('\r\n')], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'tiec-cuoi.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function WeddingEvent({ event = EVENT, onConfirm }) {
  const { year, month, day, welcome, start, lunarDate, location } = event
  const date = new Date(year, month - 1, day)
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7
  const count = new Date(year, month, 0).getDate()
  const cells = Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, i) => {
    const n = i - offset + 1
    return n >= 1 && n <= count ? n : null
  })

  return (
    <section className="relative overflow-hidden bg-[#f7f2eb] px-5 py-12 sm:py-20 text-[#79695d] font-serif">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-[460px] rounded-lg bg-[#eee4d5] px-6 py-9 sm:px-12 sm:py-12 text-center shadow-[2px_5px_14px_rgba(82,65,48,0.15)]"
        style={{ backgroundImage: 'radial-gradient(ellipse at top left, #faf4e9 0%, transparent 70%), repeating-linear-gradient(115deg, transparent 0px, rgba(121,105,93,.025) 1px, transparent 3px)' }}
      >
        
        <div className="relative z-10">
          <h2 className="text-base sm:text-lg font-semibold tracking-wide">THÔNG TIN TIỆC CƯỚI</h2>
          <p className="mt-6 text-xs sm:text-sm">TIỆC CƯỚI SẼ DIỄN RA VÀO LÚC:</p>
          <p className="mt-5 text-2xl">{start}</p>
          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
            <span className="text-[11px] sm:text-xs">{weekdays[date.getDay()]}</span>
            <span className="h-5 w-px bg-[#79695d]" />
            <span className="text-3xl leading-none">{pad(day)}</span>
            <span className="h-5 w-px bg-[#79695d]" />
            <span className="text-[11px] sm:text-xs">THÁNG {pad(month)}</span>
          </div>
          <p className="mt-5 text-xl">{year}</p>
          {lunarDate && <p className="mt-4 text-[10px] tracking-[.2em] uppercase">({lunarDate})</p>}
          <div className="mt-7 flex justify-center gap-9">
            <div><p className="text-[10px] tracking-wider">ĐÓN KHÁCH</p><p className="mt-1 text-base">{welcome}</p></div>
            <div><p className="text-[10px] tracking-wider">KHAI TIỆC</p><p className="mt-1 text-base">{start}</p></div>
          </div>
          <div className="mx-auto mt-7 max-w-[300px] rounded-lg bg-[#806e61] px-3 py-4 text-[#fff8ed] shadow-sm">
            <p className="mb-3 text-lg italic">Tháng {pad(month)} / {year}</p>
            <div className="grid grid-cols-7 border-y border-[#fff8ed]/40 py-2 text-[10px] opacity-80">
              {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((label) => <span key={label}>{label}</span>)}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-y-1">
              {cells.map((n, i) => (
                <div key={i} className="relative flex h-8 items-center justify-center text-xs">
                  {n === day && <Heart aria-hidden="true" size={27} className="absolute fill-[#fff8ed] stroke-[#fff8ed]" />}
                  <span aria-current={n === day ? 'date' : undefined} className={`relative z-10 ${n === day ? 'font-bold text-[#806e61]' : ''}`}>{n}</span>
                </div>
              ))}
            </div>
          </div>
          {location && <p className="mt-5 text-sm leading-relaxed">{location}</p>}
          <button type="button" onClick={() => downloadCalendar(event)} className="mt-6 text-xs underline underline-offset-4 hover:text-[#4f4138]">Thêm vào lịch</button>
          <div className="mt-5">
            <button type="button" disabled={!onConfirm} onClick={onConfirm} className="rounded-full bg-[#806e61] px-6 py-2.5 text-xs text-[#fff8ed] transition-colors hover:bg-[#69594d] disabled:cursor-not-allowed disabled:opacity-70">XÁC NHẬN THAM DỰ</button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

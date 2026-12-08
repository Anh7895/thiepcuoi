
import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { LockKeyhole, Heart } from 'lucide-react'
import { auth } from '../firebase'

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      )
    } catch {
      setError('Đăng nhập thất bại. Vui lòng kiểm tra thông tin.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#26070d] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#fff8ed] text-[#64182a] rounded-2xl p-8 shadow-2xl border border-[#d6b36b]">

        <Heart
          size={36}
          className="mx-auto text-[#b18b43] mb-5"
        />

        <p className="text-center tracking-[0.3em] text-xs text-[#b18b43]">
          WEDDING MANAGEMENT
        </p>

        <h1 className="font-serif text-3xl text-center mt-4">
          Quang Anh & Khánh Linh
        </h1>

        <p className="text-center text-sm mt-4 mb-8">
          Đăng nhập trang quản trị
        </p>

        <form onSubmit={handleLogin} className="space-y-4">

          <div>
            <label className="block text-sm mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
              placeholder="Email quản trị"
              className="w-full border border-[#d6b36b] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#d6b36b]"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">
              Mật khẩu
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              placeholder="Nhập mật khẩu"
              className="w-full border border-[#d6b36b] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#d6b36b]"
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#8a2434] hover:bg-[#64182a] text-white rounded-lg p-3 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <LockKeyhole size={18} />
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>

        </form>

        <a
          href="/"
          className="block text-center text-sm mt-6 hover:underline"
        >
          Quay về trang thiệp cưới
        </a>

      </div>
    </main>
  )
}

export default AdminLogin


import { useEffect, useState } from 'react'

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore'

import {
  onAuthStateChanged,
  signOut,
} from 'firebase/auth'

import {
  Users,
  Plus,
  Copy,
  Trash2,
  Search,
  ExternalLink,
  Pencil,
  Check,
  LogOut,
  Heart,
  Link2,
} from 'lucide-react'

import { db, auth } from '../firebase'
import AdminLogin from './AdminLogin'

function AdminPage() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [guests, setGuests] = useState([])
  const [guestName, setGuestName] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const isAdmin =
    user?.uid === import.meta.env.VITE_ADMIN_UID

  // Kiểm tra đăng nhập
  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setAuthLoading(false)
    })
  }, [])

  // Đồng bộ khách mời theo thời gian thực
  useEffect(() => {
    if (!isAdmin) {
      setGuests([])
      return
    }

    const q = query(
      collection(db, 'guests'),
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((item) => ({
          ...item.data(),
          id: item.id,
        }))

        setGuests(data)
      },
      (err) => {
        console.error(err)
        setError('Không thể tải danh sách khách mời.')
      }
    )

    return unsubscribe
  }, [isAdmin])

 // Tạo đường dẫn thiệp cưới
const generateLink = (id) => {
  const url = new URL(
    '/',
    import.meta.env.VITE_WEDDING_URL
  )

  url.searchParams.set('guest', id)

  return url.toString()
}
  // Thêm hoặc cập nhật khách mời
  const handleSubmit = async (e) => {
    e.preventDefault()

    const name = guestName.trim()

    if (!name || saving || !isAdmin) return

    setSaving(true)
    setError('')

    try {
      if (editingId) {
        await updateDoc(
          doc(db, 'guests', editingId),
          { name }
        )
      } else {
        await addDoc(
          collection(db, 'guests'),
          {
            name,
            createdAt: serverTimestamp(),
          }
        )
      }

      setGuestName('')
      setEditingId(null)

    } catch (err) {
      console.error(err)
      setError('Không thể lưu khách mời.')
    } finally {
      setSaving(false)
    }
  }

  // Sao chép link
  const copyLink = async (id) => {
    const link = generateLink(id)

    try {
      await navigator.clipboard.writeText(link)

      setCopiedId(id)

      setTimeout(() => {
        setCopiedId((current) =>
          current === id ? null : current
        )
      }, 2000)

    } catch {
      window.prompt('Sao chép đường dẫn thiệp:', link)
    }
  }

  // Chỉnh sửa tên
  const handleEdit = (guest) => {
    setEditingId(guest.id)
    setGuestName(guest.name)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  // Xóa khách mời
  const handleDelete = async (guest) => {
    const confirmed = window.confirm(
      `Bạn có muốn xóa khách mời "${guest.name}"?`
    )

    if (!confirmed) return

    try {
      await deleteDoc(
        doc(db, 'guests', guest.id)
      )

      if (editingId === guest.id) {
        setEditingId(null)
        setGuestName('')
      }

    } catch (err) {
      console.error(err)
      setError('Không thể xóa khách mời.')
    }
  }

  // Tìm kiếm
  const filteredGuests = guests.filter((guest) =>
    guest.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#26070d] text-[#e9ce93] flex items-center justify-center">
        Đang kiểm tra đăng nhập...
      </div>
    )
  }

  if (!user) {
    return <AdminLogin />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#26070d] text-white flex flex-col gap-5 items-center justify-center">
        <p>Tài khoản không có quyền quản trị.</p>

        <button
          onClick={() => signOut(auth)}
          className="bg-[#8a2434] px-5 py-3 rounded-lg"
        >
          Đăng xuất
        </button>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#fff8ed] text-[#64182a]">

      {/* Header */}
      <header className="bg-[#64182a] text-white px-5 py-8">

        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-5">

          <div>
            <Heart className="text-[#e9ce93] mb-3" />

            <p className="tracking-[0.3em] text-[#e9ce93] text-xs">
              WEDDING MANAGEMENT
            </p>

            <h1 className="font-serif text-3xl mt-3">
              Quang Anh & Khánh Linh
            </h1>

            <p className="mt-2 text-sm text-[#e9ce93]">
              Quản lý khách mời
            </p>
          </div>

          <button
            onClick={() => signOut(auth)}
            className="flex items-center gap-2 border border-[#e9ce93] px-4 py-2 rounded-lg"
          >
            <LogOut size={17} />
            Đăng xuất
          </button>

        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Thống kê */}
        <div className="grid grid-cols-2 gap-4 mb-8">

          <div className="bg-white border border-[#e8d6b7] rounded-xl p-5">
            <Users className="text-[#b18b43]" />

            <p className="mt-3 text-sm">
              Tổng khách mời
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {guests.length}
            </h2>
          </div>

          <div className="bg-white border border-[#e8d6b7] rounded-xl p-5">
            <Link2 className="text-[#b18b43]" />

            <p className="mt-3 text-sm">
              Link đang hoạt động
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {guests.length}
            </h2>
          </div>

        </div>

        {/* Thêm khách mời */}
        <section className="bg-white rounded-xl border border-[#e8d6b7] p-6 mb-8">

          <h2 className="font-serif text-2xl mb-5">
            {editingId
              ? 'Chỉnh sửa khách mời'
              : 'Thêm khách mời'}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >

            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Ví dụ: Gia đình anh Nguyễn Văn Nam"
              maxLength={150}
              required
              className="flex-1 min-w-0 rounded-lg border border-[#d6b36b] px-4 py-3 outline-none focus:ring-2 focus:ring-[#d6b36b]"
            />

            <button
              type="submit"
              disabled={saving}
              className="bg-[#8a2434] text-white rounded-lg px-6 py-3 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {editingId
                ? <Check size={18} />
                : <Plus size={18} />}

              {saving
                ? 'Đang lưu...'
                : editingId
                  ? 'Lưu chỉnh sửa'
                  : 'Tạo link'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null)
                  setGuestName('')
                }}
                className="border border-[#d6b36b] px-4 py-3 rounded-lg"
              >
                Hủy
              </button>
            )}

          </form>

          {error && (
            <p className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}

        </section>

        {/* Danh sách */}
        <section className="bg-white rounded-xl border border-[#e8d6b7] overflow-hidden">

          <div className="p-6 border-b border-[#e8d6b7]">

            <h2 className="font-serif text-2xl mb-5">
              Danh sách khách mời
            </h2>

            <div className="relative">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm kiếm khách mời..."
                className="w-full border border-[#e8d6b7] pl-10 pr-4 py-3 rounded-lg outline-none"
              />

            </div>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px] text-left">

              <thead className="bg-[#f9f0df] text-sm">
                <tr>
                  <th className="p-4">STT</th>
                  <th className="p-4">Tên khách mời</th>
                  <th className="p-4">Đường dẫn</th>
                  <th className="p-4">Thao tác</th>
                </tr>
              </thead>

              <tbody>

                {filteredGuests.map((guest, index) => (

                  <tr
                    key={guest.id}
                    className="border-t border-[#eee2cd] hover:bg-[#fffaf3]"
                  >

                    <td className="p-4">
                      {index + 1}
                    </td>

                    <td className="p-4 font-semibold">
                      {guest.name}
                    </td>

                    <td className="p-4">
                      <div
                        className="max-w-[220px] truncate text-xs"
                        title={generateLink(guest.id)}
                      >
                        {generateLink(guest.id)}
                      </div>
                    </td>

                    <td className="p-4">

                      <div className="flex items-center gap-2">

                        <button
                          onClick={() => copyLink(guest.id)}
                          className="bg-[#8a2434] text-white px-3 py-2 rounded-lg text-xs flex items-center gap-2"
                        >
                          {copiedId === guest.id ? (
                            <>
                              <Check size={15} />
                              Đã sao chép
                            </>
                          ) : (
                            <>
                              <Copy size={15} />
                              Copy link
                            </>
                          )}
                        </button>

                        <a
                          href={generateLink(guest.id)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Xem trước thiệp"
                          className="p-2 bg-[#f5ead5] rounded-lg"
                        >
                          <ExternalLink size={17} />
                        </a>

                        <button
                          onClick={() => handleEdit(guest)}
                          title="Chỉnh sửa"
                          className="p-2 bg-[#f5ead5] rounded-lg"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(guest)}
                          title="Xóa khách mời"
                          className="p-2 bg-red-50 text-red-600 rounded-lg"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

                {filteredGuests.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-12 text-center text-[#80515a]"
                    >
                      Không có khách mời.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </section>

      </div>
    </main>
  )
}

export default AdminPage

import { useEffect, useState } from 'react'
import { Plus, Trash2, X, Loader2, RefreshCw, AlertCircle } from 'lucide-react'

export default function BookTitles() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [formData, setFormData] = useState({
    book_id: '', title: '', publisher: '', pages: 0, author: '', category_id: ''
  })

  const fetchData = async () => {
    try {
      setIsLoading(true)
      const [resBooks, resCats] = await Promise.all([
        fetch('http://127.0.0.1:8000/book-titles'),
        fetch('http://127.0.0.1:8000/categories')
      ])

      if (resBooks.ok && resCats.ok) {
        const dataBooks = await resBooks.json()
        const dataCats = await resCats.json()
        setBooks(Array.isArray(dataBooks) ? dataBooks : [])
        setCategories(Array.isArray(dataCats) ? dataCats : [])
      }
    } catch (err) {
      setErrorMsg("Lỗi kết nối Backend. Huy nhớ bật máy chủ Python nhé!")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Vì category_id của Huy là chuỗi (CNTT, QTKD...) nên KHÔNG dùng parseInt
    const payload = {
      ...formData,
      pages: parseInt(formData.pages) || 0,
      category_id: formData.category_id 
    }

    try {
      const res = await fetch('http://127.0.0.1:8000/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        setIsModalOpen(false)
        setFormData({ book_id: '', title: '', publisher: '', pages: 0, author: '', category_id: '' })
        fetchData()
        alert("Lưu sách thành công!")
      } else {
        const err = await res.json()
        alert("Lỗi: " + (err.detail || "Không thể lưu sách"));
      }
    } catch (err) {
      alert("Lỗi hệ thống!")
    }
  }

  if (isLoading) return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Quản lý Đầu sách</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={18}/> Thêm đầu sách
        </button>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-3">Mã sách</th>
              <th className="px-6 py-3">Tên sách</th>
              <th className="px-6 py-3">Chuyên ngành</th>
              <th className="px-6 py-3 text-center">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {books.map((b) => (
              <tr key={b.book_id}>
                <td className="px-6 py-4 font-mono text-blue-600 font-bold">{b.book_id}</td>
                <td className="px-6 py-4 font-medium">{b.title}</td>
                <td className="px-6 py-4">
                  <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded text-xs font-bold border border-blue-100">
                    {/* Tìm tên hiển thị dựa trên mã CNTT, QTKD... */}
                    {categories.find(c => c.category_id === b.category_id)?.category_name || b.category_id}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button onClick={async () => { if(confirm('Xóa sách này?')) { await fetch(`http://127.0.0.1:8000/books/${b.book_id}`, {method:'DELETE'}); fetchData(); } }} className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"><Trash2 size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-xl font-bold mb-4">Thêm Đầu Sách</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input value={formData.book_id} placeholder="Mã sách (Ví dụ: BK01)" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, book_id: e.target.value})} required />
              <input value={formData.title} placeholder="Tên sách" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, title: e.target.value})} required />
              
              <div className="grid grid-cols-2 gap-3">
                <input value={formData.pages} type="number" placeholder="Số trang" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, pages: e.target.value})} />
                <input value={formData.author} placeholder="Tác giả" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, author: e.target.value})} />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase ml-1">Chuyên ngành đào tạo</label>
                <select 
                  className="w-full border p-3 rounded-xl bg-white font-medium cursor-pointer focus:ring-2 focus:ring-blue-500 outline-none" 
                  value={formData.category_id}
                  onChange={e => setFormData({...formData, category_id: e.target.value})}
                  required
                >
                  <option value="">-- Chọn một chuyên ngành --</option>
                  {categories.map(cat => (
                    <option key={cat.category_id} value={cat.category_id}>
                      {cat.category_name} {/* Sửa từ cat.name thành cat.category_name */}
                    </option>
                  ))}
                </select>
              </div>

              <button className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-95 transition-all">Lưu vào hệ thống</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="w-full text-slate-500 text-sm font-medium hover:underline">Hủy bỏ</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
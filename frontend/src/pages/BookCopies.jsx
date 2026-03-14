import { useEffect, useState } from 'react'
import { Plus, X, ClipboardList } from 'lucide-react'

export default function BookEntries() {
  const [entries, setEntries] = useState([])
  const [books, setBooks] = useState([]) // Để chọn đầu sách khi nhập
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    entry_id: '', book_id: '', entry_date: new Date().toISOString().split('T')[0], quantity: 1, price: 0
  })

  const fetchData = async () => {
    const [resEntries, resBooks] = await Promise.all([
      fetch('http://127.0.0.1:8000/entries'),
      fetch('http://127.0.0.1:8000/books')
    ])
    setEntries(await resEntries.json())
    setBooks(await resBooks.json())
  }

  useEffect(() => { fetchData() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://127.0.0.1:8000/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    if (res.ok) {
      setIsModalOpen(false)
      fetchData()
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <ClipboardList className="text-blue-600" /> Quản lý Nhập sách
        </h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-all shadow-md">
          <Plus size={18}/> Lập phiếu nhập
        </button>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Mã phiếu</th>
              <th className="px-6 py-4">Mã sách</th>
              <th className="px-6 py-4">Ngày nhập</th>
              <th className="px-6 py-4">Số lượng</th>
              <th className="px-6 py-4">Đơn giá</th>
              <th className="px-6 py-4 font-bold">Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((en) => (
              <tr key={en.entry_id} className="border-b hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium">{en.entry_id}</td>
                <td className="px-6 py-4 text-blue-600">{en.book_id}</td>
                <td className="px-6 py-4">{en.entry_date}</td>
                <td className="px-6 py-4">{en.quantity}</td>
                <td className="px-6 py-4">{en.price.toLocaleString()}đ</td>
                <td className="px-6 py-4 font-bold text-green-600">{(en.quantity * en.price).toLocaleString()}đ</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Lập Phiếu Nhập */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <h3 className="text-xl font-bold text-slate-800">Lập Phiếu Nhập Sách</h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-slate-100 p-1 rounded-full"><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">Mã phiếu nhập</label>
                <input required className="w-full border p-2 rounded-lg mt-1" onChange={e => setFormData({...formData, entry_id: e.target.value})} placeholder="PN001..." />
              </div>
              
              <div>
                <label className="text-sm font-semibold text-slate-700">Chọn đầu sách</label>
                <select required className="w-full border p-2 rounded-lg mt-1" onChange={e => setFormData({...formData, book_id: e.target.value})}>
                  <option value="">-- Chọn sách cần nhập --</option>
                  {books.map(b => (
                    <option key={b.book_id} value={b.book_id}>{b.title} ({b.book_id})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Số lượng</label>
                  <input type="number" min="1" className="w-full border p-2 rounded-lg mt-1" value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">Đơn giá (VNĐ)</label>
                  <input type="number" className="w-full border p-2 rounded-lg mt-1" onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} />
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg flex justify-between items-center">
                <span className="text-sm text-blue-700 font-medium">Tổng tiền:</span>
                <span className="text-lg font-bold text-blue-800">{(formData.quantity * formData.price).toLocaleString()}đ</span>
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
                Xác nhận nhập kho
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
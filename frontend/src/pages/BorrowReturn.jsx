import { useEffect, useState } from 'react'
import { Plus, X, BookOpen, User } from 'lucide-react'

export default function Borrows() {
  const [borrows, setBorrows] = useState([])
  const [readers, setReaders] = useState([])
  const [books, setBooks] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    ticket_id: '', reader_id: '', book_id: '', 
    borrow_date: new Date().toISOString().split('T')[0], 
    return_date: '', status: 'Đang mượn'
  })

  const fetchData = async () => {
    const [resB, resR, resBk] = await Promise.all([
      fetch('http://127.0.0.1:8000/borrows'),
      fetch('http://127.0.0.1:8000/readers'),
      fetch('http://127.0.0.1:8000/books')
    ])
    setBorrows(await resB.json())
    setReaders(await resR.json())
    setBooks(await resBk.json())
  }

  useEffect(() => { fetchData() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://127.0.0.1:8000/borrows', {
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
        <h2 className="text-2xl font-bold text-slate-800">Quản lý Mượn sách</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={18}/> Lập phiếu mượn
        </button>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Mã phiếu</th>
              <th className="px-6 py-4">Mã độc giả</th>
              <th className="px-6 py-4">Mã sách</th>
              <th className="px-6 py-4">Ngày mượn</th>
              <th className="px-6 py-4">Hạn trả</th>
              <th className="px-6 py-4">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {borrows.map((b) => (
              <tr key={b.ticket_id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4 font-medium">{b.ticket_id}</td>
                <td className="px-6 py-4">{b.reader_id}</td>
                <td className="px-6 py-4">{b.book_id}</td>
                <td className="px-6 py-4">{b.borrow_date}</td>
                <td className="px-6 py-4">{b.return_date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${b.status === 'Đang mượn' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4">Lập Phiếu Mượn Sách</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input placeholder="Mã phiếu mượn" className="w-full border p-2 rounded" onChange={e => setFormData({...formData, ticket_id: e.target.value})} required />
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><User size={12}/> Chọn Độc giả</label>
                <select className="w-full border p-2 rounded" onChange={e => setFormData({...formData, reader_id: e.target.value})} required>
                  <option value="">-- Chọn sinh viên --</option>
                  {readers.map(r => <option key={r.reader_id} value={r.reader_id}>{r.fullname} ({r.reader_id})</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><BookOpen size={12}/> Chọn Sách</label>
                <select className="w-full border p-2 rounded" onChange={e => setFormData({...formData, book_id: e.target.value})} required>
                  <option value="">-- Chọn đầu sách --</option>
                  {books.map(bk => <option key={bk.book_id} value={bk.book_id}>{bk.title}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500">Ngày mượn</label>
                  <input type="date" className="w-full border p-2 rounded" value={formData.borrow_date} readOnly />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500">Hạn trả</label>
                  <input type="date" className="w-full border p-2 rounded" onChange={e => setFormData({...formData, return_date: e.target.value})} required />
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold mt-4">Xác nhận cho mượn</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="w-full text-slate-500 text-sm">Hủy bỏ</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
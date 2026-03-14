import { useEffect, useState } from 'react'
import { Plus, Trash2, X, FolderPlus } from 'lucide-react'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({ category_id: '', name: '', description: '' })

  const fetchCategories = async () => {
    const res = await fetch('http://127.0.0.1:8000/categories')
    const data = await res.json()
    setCategories(data)
  }

  useEffect(() => { fetchCategories() }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://127.0.0.1:8000/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    if (res.ok) {
      setIsModalOpen(false)
      setFormData({ category_id: '', name: '', description: '' })
      fetchCategories()
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm("Xóa chuyên ngành này?")) {
      await fetch(`http://127.0.0.1:8000/categories/${id}`, { method: 'DELETE' })
      fetchCategories()
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Quản lý Chuyên ngành</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={18}/> Thêm Chuyên ngành
        </button>
      </div>

      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Mã chuyên ngành</th>
              <th className="px-6 py-4">Tên chuyên ngành</th>
              <th className="px-6 py-4">Mô tả</th>
              <th className="px-6 py-4 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.category_id} className="border-b hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-blue-600">{cat.category_id}</td>
                <td className="px-6 py-4">{cat.name}</td>
                <td className="px-6 py-4 text-slate-500">{cat.description}</td>
                <td className="px-6 py-4 text-center">
                  <button onClick={() => handleDelete(cat.category_id)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                    <Trash2 size={16}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Thêm */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Thêm Chuyên Ngành</h3>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                placeholder="Mã chuyên ngành (VD: IT, KT...)" 
                className="w-full border p-2 rounded"
                value={formData.category_id}
                onChange={e => setFormData({...formData, category_id: e.target.value})}
                required
              />
              <input 
                placeholder="Tên chuyên ngành" 
                className="w-full border p-2 rounded"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
              />
              <textarea 
                placeholder="Mô tả ngắn gọn" 
                className="w-full border p-2 rounded"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700">Lưu</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
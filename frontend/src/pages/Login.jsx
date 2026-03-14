import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LockKeyhole, User, AlertCircle, Loader } from 'lucide-react'
import axios from 'axios'

const API_URL = "http://localhost:8000"

export default function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Gọi backend API để xác thực
      const response = await axios.post(`${API_URL}/login`, {
        username: credentials.username,
        password: credentials.password
      })

      // Lưu user data vào localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user))
      
      // Redirect dựa trên role
      window.location.href = "/"
    } catch (err) {
      setError(err.response?.data?.detail || "Đăng nhập thất bại. Vui lòng kiểm tra tài khoản và mật khẩu")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 border border-slate-200">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-blue-50 rounded-full mb-4">
            <LockKeyhole className="text-blue-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Hệ thống Thư viện</h2>
          <p className="text-slate-500 mt-1 font-medium">Hệ thống quản lý thư viện IUH</p>
          {/* Hướng dẫn test */}
          <div className="mt-4 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <p className="font-semibold mb-2">Test Accounts:</p>
            <div className="text-left space-y-1">
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Tên đăng nhập" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              value={credentials.username}
              onChange={e => setCredentials({...credentials, username: e.target.value})}
              disabled={loading}
              required
            />
          </div>
          <div className="relative">
            <LockKeyhole className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input 
              type="password" 
              placeholder="Mật khẩu" 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              value={credentials.password}
              onChange={e => setCredentials({...credentials, password: e.target.value})}
              disabled={loading}
              required
            />
          </div>
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-200 mt-2 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Đang xác thực...
              </>
            ) : (
              'Đăng nhập hệ thống'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">
            Đại học Công Nghiệp TP.HCM - Phòng Thư viện
          </p>
        </div>
      </div>
    </div>
  )
}
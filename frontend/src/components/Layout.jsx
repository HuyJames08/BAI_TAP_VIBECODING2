import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BookOpen, BookText, 
  Library, ClipboardList, BarChart3, Search, 
  CreditCard, Undo2, LogOut, UserCircle, BellRing 
} from 'lucide-react';

const Layout = () => {
    const navigate = useNavigate();
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : { fullname: 'Khách', role: 'student' };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const menuItemClass = "flex items-center gap-3 px-4 py-2 rounded transition-all hover:bg-gray-700";

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar bên trái */}
            <aside className="w-64 text-white bg-gray-900 flex flex-col shadow-xl">
                <div className="p-5 text-xl font-bold border-b border-gray-800 text-center text-blue-400 uppercase tracking-widest">
                    IUH LIBRARY
                </div>
                
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <Link to="/" className={menuItemClass}>
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    
                    {/* --- PHÂN QUYỀN THỦ THƯ & ADMIN --- */}
                    {(user.role === 'librarian' || user.role === 'admin') && (
                        <>
                            <div className="pt-4 pb-1 px-4 text-xs font-semibold text-gray-500 uppercase">Nghiệp vụ</div>
                            <Link to="/readers" className={menuItemClass}><Users size={18} /> 1. Quản lý Độc giả</Link>
                            <Link to="/categories" className={menuItemClass}><BookText size={18} /> 2. Quản lý Chuyên ngành</Link>
                            <Link to="/book-titles" className={menuItemClass}><BookOpen size={18} /> 3. Quản lý Đầu sách</Link>
                            <Link to="/book-copies" className={menuItemClass}><Library size={18} /> 4. Quản lý Bản sao sách</Link>
                            
                            {/* HUY LƯU Ý: Chuyển hướng mục số 5 sang admin-borrow để duyệt mượn */}
                            <Link to="/admin-borrow" className={`${menuItemClass} bg-blue-900/30 text-blue-300`}>
                                <BellRing size={18} /> 5. Phê duyệt mượn sách
                            </Link>

                            <Link to="/card-approval" className={menuItemClass}>
                                <CreditCard size={18} /> Duyệt cấp thẻ
                            </Link>
                            
                            <Link to="/reports" className={menuItemClass}><BarChart3 size={18} /> 6. Báo cáo Thống kê</Link>
                        </>
                    )}

                    {/* --- PHÂN QUYỀN SINH VIÊN --- */}
                    {user.role === 'student' && (
                        <>
                            <div className="pt-4 pb-1 px-4 text-xs font-semibold text-gray-500 uppercase">Dành cho Sinh viên</div>
                            <Link to="/search-books" className={menuItemClass}>
                                <Search size={18} /> Tìm kiếm sách
                            </Link>
                            <Link to="/register-card" className={menuItemClass}>
                                <CreditCard size={18} /> Đăng ký thẻ thư viện
                            </Link>
                            <Link to="/borrow-request" className={menuItemClass}>
                                <BookOpen size={18} /> Đăng ký mượn sách
                            </Link>
                            <Link to="/return-request" className={menuItemClass}>
                                <Undo2 size={18} /> Yêu cầu trả sách
                            </Link>
                            <Link to="/my-requests" className={`${menuItemClass} bg-blue-900/30 text-blue-300`}>
                                <ClipboardList size={18} /> Yêu cầu của tôi
                            </Link>
                        </>
                    )}

                    {/* --- PHÂN QUYỀN ADMIN --- */}
                    {user.role === 'admin' && (
                        <>
                            <div className="pt-4 pb-1 px-4 text-xs font-semibold text-gray-500 uppercase">Hệ thống</div>
                            <Link to="/staffs" className={`${menuItemClass} text-indigo-300 font-semibold`}>
                                <UserCircle size={18} /> 7. Quản lý Nhân viên
                            </Link>
                        </>
                    )}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <button onClick={handleLogout} className="flex items-center justify-center gap-2 w-full px-4 py-2 text-white bg-red-600 rounded hover:bg-red-700 transition-all font-medium">
                        <LogOut size={18} /> Đăng xuất
                    </button>
                </div>
            </aside>

            {/* Nội dung chính bên phải */}
            <main className="flex-1 overflow-y-auto">
                <header className="p-4 bg-white shadow-sm flex justify-between items-center border-b border-gray-200">
                    <span className="font-bold text-gray-800 text-lg">Hệ thống Thư viện số</span>
                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm font-bold text-gray-900 leading-none">{user.fullname}</p>
                            <p className="text-xs text-gray-500 uppercase mt-1 tracking-tighter">Quyền: {user.role}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold border-2 border-white shadow-sm uppercase">
                            {user.fullname.charAt(0)}
                        </div>
                    </div>
                </header>

                <div className="p-6 max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
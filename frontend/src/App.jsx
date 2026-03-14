import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Readers from './pages/Readers';
import Categories from './pages/Categories';
import BookTitles from './pages/BookTitles';
import BookCopies from './pages/BookCopies';
import BorrowReturn from './pages/BorrowReturn';
import Reports from './pages/Reports';
import Staffs from './pages/Staffs';

// --- IMPORT CÁC TRANG CHO SINH VIÊN ---
import SearchBooks from './pages/SearchBooks';
import RegisterCard from './pages/RegisterCard';
import BorrowRequest from './pages/BorrowRequest';
import ReturnRequest from './pages/ReturnRequest';

// --- IMPORT TRANG ADMIN DUYỆT MƯỢN MỚI ---
import AdminDashboard from './pages/AdminDashboard';
import CardApproval from './pages/CardApproval';
import MyRequests from './pages/MyRequests'; 

// --- HÀM BẢO VỆ ROUTE ---
const ProtectedRoute = ({ children, allowedRoles }) => {
  const userStr = localStorage.getItem('user');
  
  // Nếu chưa đăng nhập -> đá về trang login
  if (!userStr) return <Navigate to="/login" replace />;

  const user = JSON.parse(userStr);
  
  // Nếu có yêu cầu quyền cụ thể mà user không khớp -> đá về trang chủ Dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; 
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Trang Đăng nhập (Nằm ngoài Layout) */}
        <Route path="/login" element={<Login />} />

        {/* 2. Toàn bộ các trang nằm trong Layout (Yêu cầu phải đăng nhập) */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          {/* TRANG CHỦ MẶC ĐỊNH */}
          <Route index element={<Dashboard />} />
          
          {/* --- NHÓM SINH VIÊN --- */}
          <Route path="search-books" element={<SearchBooks />} />
          <Route path="register-card" element={<RegisterCard />} />
          <Route path="borrow-request" element={<BorrowRequest />} />
          <Route path="return-request" element={<ReturnRequest />} />
          <Route path="my-requests" element={<MyRequests />} />

          {/* --- NHÓM THỦ THƯ & ADMIN --- */}
          <Route path="admin-borrow" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="card-approval" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <CardApproval />
            </ProtectedRoute>
          } />
          
          <Route path="readers" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <Readers />
            </ProtectedRoute>
          } />
          
          <Route path="categories" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <Categories />
            </ProtectedRoute>
          } />

          {/* CHÚ Ý: Đảm bảo file pages/BookTitles.jsx đã được export default đúng */}
          <Route path="book-titles" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <BookTitles />
            </ProtectedRoute>
          } />

          <Route path="book-copies" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <BookCopies />
            </ProtectedRoute>
          } />

          <Route path="borrow-return" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <BorrowReturn />
            </ProtectedRoute>
          } />

          <Route path="reports" element={
            <ProtectedRoute allowedRoles={['librarian', 'admin']}>
              <Reports />
            </ProtectedRoute>
          } />

          {/* --- CHỈ ADMIN --- */}
          <Route path="staffs" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Staffs />
            </ProtectedRoute>
          } />
        </Route>

        {/* 3. Chặn các link không tồn tại */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
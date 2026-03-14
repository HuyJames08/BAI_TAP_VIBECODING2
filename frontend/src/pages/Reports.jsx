import React, { useState, useEffect } from 'react';
import { Loader2, TrendingUp, AlertTriangle } from 'lucide-react';

const Reports = () => {
    const [stats, setStats] = useState({ topBooks: [], overdueReaders: [] });
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const response = await fetch('http://127.0.0.1:8000/reports/real-stats');
            const data = await response.json();
            setStats(data);
        } catch (err) {
            console.error("Lỗi lấy dữ liệu:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        // Auto-refresh mỗi 5 giây
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return <div className="flex justify-center p-10"><Loader2 className="animate-spin" size={32} /></div>;
    }

    return (
        <div className="p-6 space-y-8 bg-slate-50 min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Báo Cáo Thống Kê Thực Tế</h1>
                <p className="text-gray-500">Thông tin cập nhật mỗi 5 giây</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Bảng 1: Top sách mượn nhiều */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <TrendingUp className="text-blue-600" size={24} />
                        <h3 className="text-lg font-bold text-blue-700">Top Đầu Sách Mượn Nhiều</h3>
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                            <tr>
                                <th className="px-4 py-3">Mã Sách</th>
                                <th className="px-4 py-3">Tên Sách</th>
                                <th className="px-4 py-3 text-center">Lượt mượn</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.topBooks.length > 0 ? stats.topBooks.map((book, index) => (
                                <tr key={index} className="border-b hover:bg-blue-50 transition-colors">
                                    <td className="px-4 py-3 font-mono text-blue-600 font-bold">{book.id}</td>
                                    <td className="px-4 py-3 font-bold">{book.title}</td>
                                    <td className="px-4 py-3 text-center text-green-600 font-bold">{book.count}</td>
                                </tr>
                            )) : <tr><td colSpan="3" className="text-center p-4 text-gray-500">Chưa có dữ liệu mượn sách</td></tr>}
                        </tbody>
                    </table>
                </div>

                {/* Bảng 2: Độc giả quá hạn */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <AlertTriangle className="text-red-600" size={24} />
                        <h3 className="text-lg font-bold text-red-600">Độc Giả Quá Hạn</h3>
                    </div>
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                            <tr>
                                <th className="px-4 py-3">Họ Tên</th>
                                <th className="px-4 py-3">Tên Sách</th>
                                <th className="px-4 py-3 text-center">Quá hạn</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.overdueReaders.length > 0 ? stats.overdueReaders.map((reader, index) => (
                                <tr key={index} className="border-b hover:bg-red-50 transition-colors">
                                    <td className="px-4 py-3 font-bold text-gray-800">{reader.name}</td>
                                    <td className="px-4 py-3">{reader.book}</td>
                                    <td className="px-4 py-3 text-center">
                                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg font-bold text-xs">
                                            {reader.days} ngày
                                        </span>
                                    </td>
                                </tr>
                            )) : <tr><td colSpan="3" className="text-center p-4 text-gray-500">✅ Không có độc giả quá hạn</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-700">
                    💡 <strong>Lưu ý:</strong> Số ngày "Quá hạn" là số ngày tính từ ngày hẹn trả đến hôm nay. Những sinh viên này đang mượn sách quá thời hạn cho phép.
                </p>
            </div>
        </div>
    );
};

export default Reports;
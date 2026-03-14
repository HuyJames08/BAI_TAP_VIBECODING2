import React from 'react';

const Dashboard = () => {
    return (
        <div className="p-6">
            <h1 className="mb-6 text-2xl font-bold text-gray-800">Dashboard Tổng Quan</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="p-6 bg-white border-l-4 border-blue-500 rounded shadow">
                    <h2 className="text-gray-500">Tổng Số Độc Giả</h2>
                    <p className="text-3xl font-bold text-gray-800">1,250</p>
                </div>

                {/* Card 2 */}
                <div className="p-6 bg-white border-l-4 border-green-500 rounded shadow">
                    <h2 className="text-gray-500">Tổng Số Đầu Sách</h2>
                    <p className="text-3xl font-bold text-gray-800">840</p>
                </div>

                {/* Card 3 */}
                <div className="p-6 bg-white border-l-4 border-red-500 rounded shadow">
                    <h2 className="text-gray-500">Sách Đang Mượn</h2>
                    <p className="text-3xl font-bold text-gray-800">120</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
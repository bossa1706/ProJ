'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { adminAPI } from '@/lib/api';
import { User, Dealer, Car } from '@/types';
import { CheckCircle, XCircle, Eye, Trash2, Shield, Users, Building, Car as CarIcon } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'dealers' | 'reports'>('overview');

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.Role !== 'admin')) {
      router.push('/login');
      return;
    }
    if (isAuthenticated && user?.Role === 'admin') {
      loadData();
    }
  }, [isAuthenticated, user, isLoading]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [usersData, dealersData, reportsData] = await Promise.all([
        adminAPI.getUsers(),
        adminAPI.getDealers(),
        adminAPI.getReports(),
      ]);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setDealers(Array.isArray(dealersData) ? dealersData : []);
      setReports(Array.isArray(reportsData) ? reportsData : []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveDealer = async (dealerId: number) => {
    try {
      await adminAPI.approveDealer(dealerId);
      setDealers(dealers.map(dealer => 
        dealer.ID === dealerId ? { ...dealer, IsApproved: true } : dealer
      ));
      alert('อนุมัติร้านค้าสำเร็จ');
    } catch (error) {
      console.error('Failed to approve dealer:', error);
      alert('เกิดข้อผิดพลาด');
    }
  };

  const handleHideCar = async (carId: number) => {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการซ่อนรถคันนี้?')) return;
    
    try {
      await adminAPI.hideCar(carId);
      alert('ซ่อนรถสำเร็จ');
    } catch (error) {
      console.error('Failed to hide car:', error);
      alert('เกิดข้อผิดพลาด');
    }
  };

  const handleDeleteCar = async (carId: number) => {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรถคันนี้?')) return;
    
    try {
      await adminAPI.deleteCar(carId);
      alert('ลบรถสำเร็จ');
    } catch (error) {
      console.error('Failed to delete car:', error);
      alert('เกิดข้อผิดพลาด');
    }
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  const pendingDealers = dealers.filter(d => !d.IsApproved);
  const totalUsers = users.length;
  const totalDealers = dealers.length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ดผู้ดูแลระบบ</h1>
          <p className="text-gray-600 mt-2">จัดการระบบและผู้ใช้งานทั้งหมด</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">ผู้ใช้ทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-900">{totalUsers}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">ร้านค้าทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-900">{totalDealers}</p>
              </div>
              <Building className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">รออนุมัติ</p>
                <p className="text-2xl font-bold text-gray-900">{pendingDealers.length}</p>
              </div>
              <Shield className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">รายงาน</p>
                <p className="text-2xl font-bold text-gray-900">{reports.length}</p>
              </div>
              <CarIcon className="h-8 w-8 text-red-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                ภาพรวม
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                ผู้ใช้ ({totalUsers})
              </button>
              <button
                onClick={() => setActiveTab('dealers')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'dealers'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                ร้านค้า ({totalDealers})
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'reports'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                รายงาน ({reports.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">ภาพรวมระบบ</h2>
              
              {pendingDealers.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-4 text-yellow-600">ร้านค้ารออนุมัติ ({pendingDealers.length})</h3>
                  <div className="space-y-4">
                    {pendingDealers.map((dealer) => (
                      <div key={dealer.ID} className="border rounded-lg p-4 flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{dealer.ShopName}</p>
                          <p className="text-sm text-gray-600">{dealer.Province}</p>
                          <p className="text-sm text-gray-500">{dealer.User?.Email}</p>
                        </div>
                        <button
                          onClick={() => handleApproveDealer(dealer.ID)}
                          className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                          <CheckCircle className="h-5 w-5" />
                          <span>อนุมัติ</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {reports.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-red-600">รายงานล่าสุด ({reports.length})</h3>
                  <div className="space-y-4">
                    {reports.slice(0, 5).map((report) => (
                      <div key={report.ID} className="border rounded-lg p-4">
                        <p className="font-semibold">รถ ID: {report.CarID}</p>
                        <p className="text-sm text-gray-600">{report.Reason}</p>
                        <p className="text-xs text-gray-500 mt-2">
                          {new Date(report.CreatedAt).toLocaleString('th-TH')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">ผู้ใช้ทั้งหมด</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ชื่อ</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">อีเมล</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">บทบาท</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">สถานะ</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((u) => (
                      <tr key={u.ID}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.ID}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.Name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.Email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.Role}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {u.IsActive ? (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                              ใช้งาน
                            </span>
                          ) : (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                              ปิดใช้งาน
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'dealers' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">ร้านค้าทั้งหมด</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ร้านค้า</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">จังหวัด</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">เบอร์โทร</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">สถานะ</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">การจัดการ</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {dealers.map((dealer) => (
                      <tr key={dealer.ID}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{dealer.ShopName}</div>
                          <div className="text-sm text-gray-500">{dealer.User?.Email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dealer.Province}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dealer.Phone}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {dealer.IsApproved ? (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                              อนุมัติแล้ว
                            </span>
                          ) : (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                              รออนุมัติ
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {!dealer.IsApproved && (
                            <button
                              onClick={() => handleApproveDealer(dealer.ID)}
                              className="text-green-600 hover:text-green-900"
                            >
                              อนุมัติ
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">รายงานทั้งหมด</h2>
              {reports.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600">ไม่มีรายงาน</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reports.map((report) => (
                    <div key={report.ID} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">รถ ID: {report.CarID}</p>
                          <p className="text-sm text-gray-600 mt-1">{report.Reason}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleHideCar(report.CarID)}
                            className="text-yellow-600 hover:text-yellow-900"
                          >
                            <Eye className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteCar(report.CarID)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(report.CreatedAt).toLocaleString('th-TH')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

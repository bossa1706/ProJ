'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { carAPI, leadAPI, reviewAPI, dealerAPI } from '@/lib/api';
import { Car, Lead, Review } from '@/types';
import { Plus, Edit, Trash2, Eye, Phone, MessageCircle, Star, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DealerDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [cars, setCars] = useState<Car[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'cars' | 'leads' | 'reviews' | 'stats'>('cars');

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.Role !== 'dealer')) {
      router.push('/login');
      return;
    }
    if (isAuthenticated && user?.Role === 'dealer') {
      loadData();
    }
  }, [isAuthenticated, user, isLoading]);

  const loadData = async () => {
    try {
      setLoading(true);
      // Load cars, leads, reviews
      // Note: You may need to add endpoints to get dealer's own cars
      const carsData = await carAPI.getCars();
      setCars(Array.isArray(carsData) ? carsData : []);
      
      // Load leads for dealer (you may need to get dealer ID first)
      // const leadsData = await leadAPI.getLeadsByDealer(dealerId);
      // setLeads(Array.isArray(leadsData) ? leadsData : []);
      
      // Load reviews for dealer
      // const reviewsData = await reviewAPI.getReviewsByDealer(dealerId);
      // setReviews(Array.isArray(reviewsData) ? reviewsData : []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCar = async (carId: number) => {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรถคันนี้?')) return;
    
    try {
      await carAPI.deleteCar(carId);
      setCars(cars.filter(car => car.ID !== carId));
      alert('ลบรถสำเร็จ');
    } catch (error) {
      console.error('Failed to delete car:', error);
      alert('เกิดข้อผิดพลาดในการลบรถ');
    }
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.Rating, 0) / reviews.length
    : 0;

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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ดผู้ขาย</h1>
          <p className="text-gray-600 mt-2">จัดการรถยนต์และดูสถิติการขายของคุณ</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">รถทั้งหมด</p>
                <p className="text-2xl font-bold text-gray-900">{cars.length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">คนติดต่อ</p>
                <p className="text-2xl font-bold text-gray-900">{leads.length}</p>
              </div>
              <Phone className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">รีวิว</p>
                <p className="text-2xl font-bold text-gray-900">{reviews.length}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">คะแนนเฉลี่ย</p>
                <p className="text-2xl font-bold text-gray-900">
                  {averageRating > 0 ? averageRating.toFixed(1) : '-'}
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600 fill-current" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('cars')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'cars'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                รถยนต์ของฉัน
              </button>
              <button
                onClick={() => setActiveTab('leads')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'leads'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                ผู้สนใจ ({leads.length})
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'reviews'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                รีวิว ({reviews.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === 'cars' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">รถยนต์ของฉัน</h2>
                <Link
                  href="/dealer/cars/new"
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <Plus className="h-5 w-5" />
                  <span>เพิ่มรถใหม่</span>
                </Link>
              </div>

              {cars.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 mb-4">ยังไม่มีรถยนต์</p>
                  <Link
                    href="/dealer/cars/new"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    เพิ่มรถคันแรก
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          รถยนต์
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ราคา
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          สถานะ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ดู
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          การจัดการ
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {cars.map((car) => (
                        <tr key={car.ID}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {car.Brand} {car.ModelName}
                              </div>
                              <div className="text-sm text-gray-500">
                                ปี {car.Year} • {car.Mileage.toLocaleString('th-TH')} กม.
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {car.Price.toLocaleString('th-TH')} บาท
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                car.Status === 'available'
                                  ? 'bg-green-100 text-green-800'
                                  : car.Status === 'contacted'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {car.Status === 'available'
                                ? 'พร้อมขาย'
                                : car.Status === 'contacted'
                                ? 'มีคนติดต่อ'
                                : 'ขายแล้ว'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {car.Views} ครั้ง
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <Link
                              href={`/cars/${car.ID}`}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Eye className="h-5 w-5 inline" />
                            </Link>
                            <Link
                              href={`/dealer/cars/${car.ID}/edit`}
                              className="text-yellow-600 hover:text-yellow-900"
                            >
                              <Edit className="h-5 w-5 inline" />
                            </Link>
                            <button
                              onClick={() => handleDeleteCar(car.ID)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-5 w-5 inline" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'leads' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">ผู้สนใจซื้อรถ</h2>
              {leads.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600">ยังไม่มีคนติดต่อ</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {leads.map((lead) => (
                    <div key={lead.ID} className="border-b pb-4 last:border-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">รถ ID: {lead.CarID}</p>
                          <p className="text-sm text-gray-600">
                            ติดต่อผ่าน:{' '}
                            {lead.ContactVia === 'call' ? 'โทรศัพท์' : lead.ContactVia === 'line' ? 'Line' : 'ข้อความ'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(lead.CreatedAt).toLocaleString('th-TH')}
                          </p>
                        </div>
                        {lead.ContactVia === 'call' && <Phone className="h-5 w-5 text-green-600" />}
                        {lead.ContactVia === 'line' && <MessageCircle className="h-5 w-5 text-green-500" />}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">รีวิวจากลูกค้า</h2>
              {reviews.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600">ยังไม่มีรีวิว</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.ID} className="border-b pb-4 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-5 w-5 ${
                                    i < review.Rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="font-semibold">{review.User?.Name || 'ผู้ใช้'}</span>
                          </div>
                          <p className="text-gray-700">{review.Comment}</p>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(review.CreatedAt).toLocaleDateString('th-TH')}
                        </span>
                      </div>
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

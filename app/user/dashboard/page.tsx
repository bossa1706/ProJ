'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { favoriteAPI } from '@/lib/api';
import { Favorite } from '@/types';
import CarCard from '@/components/CarCard';
import { Heart, MessageCircle } from 'lucide-react';

export default function UserDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'favorites' | 'messages'>('favorites');

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.Role !== 'customer')) {
      router.push('/login');
      return;
    }
    if (isAuthenticated && user?.Role === 'customer') {
      loadFavorites();
    }
  }, [isAuthenticated, user, isLoading]);

  const loadFavorites = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await favoriteAPI.getFavoritesByUser(user.ID);
      setFavorites(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (favoriteId: number) => {
    try {
      await favoriteAPI.removeFavorite(favoriteId);
      setFavorites(favorites.filter(f => f.ID !== favoriteId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
      alert('เกิดข้อผิดพลาดในการลบรายการโปรด');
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">บัญชีของฉัน</h1>
          <p className="text-gray-600 mt-2">จัดการรายการโปรดและข้อความของคุณ</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('favorites')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'favorites'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Heart className="h-5 w-5" />
                <span>รายการโปรด ({favorites.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('messages')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === 'messages'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <MessageCircle className="h-5 w-5" />
                <span>ข้อความ</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === 'favorites' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">รายการโปรด</h2>
              {favorites.length === 0 ? (
                <div className="text-center py-12">
                  <Heart className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600 mb-4">ยังไม่มีรายการโปรด</p>
                  <a
                    href="/cars"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    ค้นหารถยนต์
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((favorite) => (
                    favorite.Car && (
                      <div key={favorite.ID} className="relative">
                        <CarCard car={favorite.Car} />
                        <button
                          onClick={() => handleRemoveFavorite(favorite.ID)}
                          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-red-50 text-red-600 transition"
                          title="ลบจากรายการโปรด"
                        >
                          <Heart className="h-5 w-5 fill-current" />
                        </button>
                      </div>
                    )
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'messages' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">ข้อความ</h2>
              <div className="text-center py-12">
                <MessageCircle className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">ยังไม่มีข้อความ</p>
                <p className="text-sm text-gray-500 mt-2">
                  ข้อความจากผู้ขายจะแสดงที่นี่
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

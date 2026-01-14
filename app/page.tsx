'use client';

import { useState, useEffect } from 'react';
import { carAPI } from '@/lib/api';
import { Car, CarFilterParams } from '@/types';
import CarCard from '@/components/CarCard';
import CarFilter from '@/components/CarFilter';
import { Car as CarIcon, TrendingUp, Shield, Users } from 'lucide-react';

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [featuredCars, setFeaturedCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<CarFilterParams>({});

  useEffect(() => {
    loadCars();
    loadFeaturedCars();
  }, []);

  useEffect(() => {
    loadCars();
  }, [filters]);

  const loadCars = async () => {
    try {
      setLoading(true);
      const data = await carAPI.getCars(filters);
      setCars(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load cars:', error);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  const loadFeaturedCars = async () => {
    try {
      const data = await carAPI.getCars({ IsFeatured: true });
      setFeaturedCars(Array.isArray(data) ? data.slice(0, 6) : []);
    } catch (error) {
      console.error('Failed to load featured cars:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              ค้นหารถยนต์ที่ใช่สำหรับคุณ
          </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              รถยนต์มือหนึ่งและมือสองคุณภาพดี ราคายุติธรรม
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">ราคายุติธรรม</h3>
                <p className="text-blue-100">เปรียบเทียบราคาจากร้านค้าจริง</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Shield className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">เชื่อถือได้</h3>
                <p className="text-blue-100">ร้านค้าที่ผ่านการตรวจสอบ</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <Users className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">ชุมชนใหญ่</h3>
                <p className="text-blue-100">ผู้ซื้อและผู้ขายหลายพันคน</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      {featuredCars.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-2 mb-6">
              <CarIcon className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">รถยนต์แนะนำ</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCars.map((car) => (
                <CarCard key={car.ID} car={car} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filter and Cars Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CarFilter onFilterChange={setFilters} initialFilters={filters} />

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-12">
              <CarIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ไม่พบรถยนต์</h3>
              <p className="text-gray-600">ลองเปลี่ยนเงื่อนไขการค้นหา</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  พบ <span className="font-semibold text-gray-900">{cars.length}</span> คัน
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cars.map((car) => (
                  <CarCard key={car.ID} car={car} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

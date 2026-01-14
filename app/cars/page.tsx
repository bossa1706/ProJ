'use client';

import { useState, useEffect } from 'react';
import { carAPI } from '@/lib/api';
import { Car, CarFilterParams } from '@/types';
import CarCard from '@/components/CarCard';
import CarFilter from '@/components/CarFilter';

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<CarFilterParams>({});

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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">รถยนต์ทั้งหมด</h1>
        
        <CarFilter onFilterChange={setFilters} initialFilters={filters} />

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-12">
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
    </div>
  );
}

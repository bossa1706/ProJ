'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { CarFilterParams } from '@/types';

interface CarFilterProps {
  onFilterChange: (filters: CarFilterParams) => void;
  initialFilters?: CarFilterParams;
}

const brands = ['Toyota', 'Honda', 'Isuzu', 'Mazda', 'Nissan', 'Mitsubishi', 'Ford', 'Chevrolet', 'BMW', 'Mercedes-Benz'];
const carTypes = ['sedan', 'suv', 'pickup', 'hatchback', 'wagon', 'coupe'];
const fuelTypes = ['benzine', 'diesel', 'hybrid', 'electric'];
const transmissions = ['manual', 'automatic', 'cvt'];
const provinces = ['กรุงเทพฯ', 'เชียงใหม่', 'ภูเก็ต', 'ชลบุรี', 'นนทบุรี', 'สมุทรปราการ', 'ปทุมธานี', 'ขอนแก่น', 'นครราชสีมา', 'สงขลา'];

export default function CarFilter({ onFilterChange, initialFilters = {} }: CarFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<CarFilterParams>({
    search: initialFilters.search || '',
    brand: initialFilters.brand || '',
    carType: initialFilters.carType || '',
    fuelType: initialFilters.fuelType || '',
    transmission: initialFilters.transmission || '',
    province: initialFilters.province || '',
    minPrice: initialFilters.minPrice,
    maxPrice: initialFilters.maxPrice,
    minYear: initialFilters.minYear,
    maxYear: initialFilters.maxYear,
  });

  const handleFilterChange = (key: keyof CarFilterParams, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters: CarFilterParams = {};
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined && value !== null && value !== ''
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="ค้นหารถยนต์..."
            value={filters.search || ''}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
        >
          <Filter className="h-5 w-5" />
          <span>กรองข้อมูล</span>
          {hasActiveFilters && (
            <span className="bg-blue-500 text-white rounded-full px-2 py-0.5 text-xs">
              มีการกรอง
            </span>
          )}
        </button>
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            <X className="h-5 w-5" />
            <span>ล้างทั้งหมด</span>
          </button>
        )}
      </div>

      {/* Filter Options */}
      {isOpen && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ยี่ห้อ</label>
            <select
              value={filters.brand || ''}
              onChange={(e) => handleFilterChange('brand', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">ทั้งหมด</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Car Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ประเภท</label>
            <select
              value={filters.carType || ''}
              onChange={(e) => handleFilterChange('carType', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">ทั้งหมด</option>
              {carTypes.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">เชื้อเพลิง</label>
            <select
              value={filters.fuelType || ''}
              onChange={(e) => handleFilterChange('fuelType', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">ทั้งหมด</option>
              {fuelTypes.map((fuel) => (
                <option key={fuel} value={fuel}>
                  {fuel.charAt(0).toUpperCase() + fuel.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Transmission */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">เกียร์</label>
            <select
              value={filters.transmission || ''}
              onChange={(e) => handleFilterChange('transmission', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">ทั้งหมด</option>
              {transmissions.map((trans) => (
                <option key={trans} value={trans}>
                  {trans.charAt(0).toUpperCase() + trans.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Province */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">จังหวัด</label>
            <select
              value={filters.province || ''}
              onChange={(e) => handleFilterChange('province', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">ทั้งหมด</option>
              {provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>

          {/* Min Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ราคาต่ำสุด (บาท)</label>
            <input
              type="number"
              value={filters.minPrice || ''}
              onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Max Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ราคาสูงสุด (บาท)</label>
            <input
              type="number"
              value={filters.maxPrice || ''}
              onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="99999999"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Year Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ปีผลิต</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={filters.minYear || ''}
                onChange={(e) => handleFilterChange('minYear', e.target.value ? Number(e.target.value) : undefined)}
                placeholder="ปีเริ่มต้น"
                min="1990"
                max="2024"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                value={filters.maxYear || ''}
                onChange={(e) => handleFilterChange('maxYear', e.target.value ? Number(e.target.value) : undefined)}
                placeholder="ปีสิ้นสุด"
                min="1990"
                max="2024"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

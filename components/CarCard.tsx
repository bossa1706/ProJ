'use client';

import Link from 'next/link';
import { Car as CarIcon, Calendar, Gauge, MapPin, Star } from 'lucide-react';
import { Car } from '@/types';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const mainImage = car.Images && car.Images.length > 0 
    ? car.Images[0].ImageURL 
    : '/placeholder-car.jpg';

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link href={`/cars/${car.ID}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
        {/* Image */}
        <div className="relative h-48 w-full bg-gray-200">
          {car.IsFeatured && (
            <div className="absolute top-2 left-2 z-10 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              ⭐ ฟีเจอร์
            </div>
          )}
          {car.IsPromoted && (
            <div className="absolute top-2 right-2 z-10 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              โปรโมท
            </div>
          )}
          <img
            src={mainImage}
            alt={`${car.Brand} ${car.ModelName}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
            {car.Brand} {car.ModelName}
          </h3>

          {/* Price */}
          <div className="text-2xl font-bold text-blue-600 mb-3">
            {formatPrice(car.Price)}
          </div>

          {/* Details */}
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>ปี {car.Year}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Gauge className="h-4 w-4" />
              <span>{car.Mileage.toLocaleString('th-TH')} กม.</span>
            </div>
            <div className="flex items-center space-x-2">
              <CarIcon className="h-4 w-4" />
              <span>{car.CarType} • {car.FuelType} • {car.Transmission}</span>
            </div>
            {car.Dealer && (
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>{car.Dealer.Province}</span>
              </div>
            )}
          </div>

          {/* Status Badge */}
          <div className="mt-3 pt-3 border-t">
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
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
          </div>
        </div>
      </div>
    </Link>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { carAPI, dealerAPI } from '@/lib/api';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X, AlertCircle } from 'lucide-react';

const carSchema = z.object({
  Brand: z.string().min(1, 'กรุณาเลือกยี่ห้อ'),
  ModelName: z.string().min(1, 'กรุณากรอกรุ่น'),
  Year: z.number().min(1990).max(2024),
  Mileage: z.number().min(0),
  Price: z.number().min(0),
  CarType: z.string().min(1, 'กรุณาเลือกประเภท'),
  FuelType: z.string().min(1, 'กรุณาเลือกเชื้อเพลิง'),
  Transmission: z.string().min(1, 'กรุณาเลือกเกียร์'),
  Color: z.string().min(1, 'กรุณากรอกสี'),
  Description: z.string().optional(),
});

type CarFormData = z.infer<typeof carSchema>;

const brands = ['Toyota', 'Honda', 'Isuzu', 'Mazda', 'Nissan', 'Mitsubishi', 'Ford', 'Chevrolet', 'BMW', 'Mercedes-Benz'];
const carTypes = ['sedan', 'suv', 'pickup', 'hatchback', 'wagon', 'coupe'];
const fuelTypes = ['benzine', 'diesel', 'hybrid', 'electric'];
const transmissions = ['manual', 'automatic', 'cvt'];

export default function NewCarPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CarFormData>({
    resolver: zodResolver(carSchema),
    defaultValues: {
      Year: new Date().getFullYear(),
    },
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: CarFormData) => {
    if (!user) {
      setError('กรุณาเข้าสู่ระบบ');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // Get dealer ID
      const dealers = await dealerAPI.getDealers();
      const dealer = Array.isArray(dealers) 
        ? dealers.find((d: any) => d.UserID === user.ID)
        : null;

      if (!dealer) {
        setError('ไม่พบข้อมูลร้านค้า');
        return;
      }

      const carData = {
        car: {
          DealerID: dealer.ID,
          ...data,
          Status: 'available',
        },
        images: images.map((url, index) => ({
          ImageURL: url,
          SortOrder: index,
        })),
      };

      await carAPI.createCar(carData);
      router.push('/dealer/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'เกิดข้อผิดพลาดในการเพิ่มรถ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">เพิ่มรถยนต์ใหม่</h1>
          <p className="text-gray-600 mt-2">กรอกข้อมูลรถยนต์ที่ต้องการขาย</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-md p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ยี่ห้อ *</label>
              <select
                {...register('Brand')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">เลือกยี่ห้อ</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
              {errors.Brand && (
                <p className="mt-1 text-sm text-red-600">{errors.Brand.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">รุ่น *</label>
              <input
                {...register('ModelName')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="รุ่นรถยนต์"
              />
              {errors.ModelName && (
                <p className="mt-1 text-sm text-red-600">{errors.ModelName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ปีผลิต *</label>
              <input
                {...register('Year', { valueAsNumber: true })}
                type="number"
                min="1990"
                max="2024"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              {errors.Year && (
                <p className="mt-1 text-sm text-red-600">{errors.Year.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เลขไมล์ *</label>
              <input
                {...register('Mileage', { valueAsNumber: true })}
                type="number"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="เลขไมล์"
              />
              {errors.Mileage && (
                <p className="mt-1 text-sm text-red-600">{errors.Mileage.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ราคา (บาท) *</label>
              <input
                {...register('Price', { valueAsNumber: true })}
                type="number"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="ราคา"
              />
              {errors.Price && (
                <p className="mt-1 text-sm text-red-600">{errors.Price.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ประเภท *</label>
              <select
                {...register('CarType')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">เลือกประเภท</option>
                {carTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
              {errors.CarType && (
                <p className="mt-1 text-sm text-red-600">{errors.CarType.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เชื้อเพลิง *</label>
              <select
                {...register('FuelType')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">เลือกเชื้อเพลิง</option>
                {fuelTypes.map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel.charAt(0).toUpperCase() + fuel.slice(1)}
                  </option>
                ))}
              </select>
              {errors.FuelType && (
                <p className="mt-1 text-sm text-red-600">{errors.FuelType.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">เกียร์ *</label>
              <select
                {...register('Transmission')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">เลือกเกียร์</option>
                {transmissions.map((trans) => (
                  <option key={trans} value={trans}>
                    {trans.charAt(0).toUpperCase() + trans.slice(1)}
                  </option>
                ))}
              </select>
              {errors.Transmission && (
                <p className="mt-1 text-sm text-red-600">{errors.Transmission.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">สี *</label>
              <input
                {...register('Color')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="สีรถยนต์"
              />
              {errors.Color && (
                <p className="mt-1 text-sm text-red-600">{errors.Color.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย</label>
              <textarea
                {...register('Description')}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="รายละเอียดเพิ่มเติมเกี่ยวกับรถยนต์"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">รูปภาพ</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  <Upload className="h-12 w-12 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">คลิกเพื่ออัปโหลดรูปภาพ</span>
                  <span className="text-xs text-gray-500 mt-1">หรือลากไฟล์มาวางที่นี่</span>
                </label>
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-4 mt-4">
                  {images.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image}
                        alt={`Upload ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex space-x-4 pt-6 border-t">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'กำลังบันทึก...' : 'บันทึก'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

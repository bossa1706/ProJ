'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Car, Mail, Lock, User, Phone, MapPin, Building, AlertCircle } from 'lucide-react';
import Link from 'next/link';

const customerSchema = z.object({
  name: z.string().min(2, 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร'),
  email: z.string().email('อีเมลไม่ถูกต้อง'),
  password: z.string().min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'รหัสผ่านไม่ตรงกัน',
  path: ['confirmPassword'],
});

const dealerSchema = z.object({
  name: z.string().min(2, 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร'),
  email: z.string().email('อีเมลไม่ถูกต้อง'),
  password: z.string().min(6, 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร'),
  confirmPassword: z.string(),
  shopName: z.string().min(2, 'ชื่อร้านต้องมีอย่างน้อย 2 ตัวอักษร'),
  phone: z.string().min(10, 'เบอร์โทรศัพท์ไม่ถูกต้อง'),
  address: z.string().min(5, 'ที่อยู่ต้องมีอย่างน้อย 5 ตัวอักษร'),
  province: z.string().min(1, 'กรุณาเลือกจังหวัด'),
  lineID: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'รหัสผ่านไม่ตรงกัน',
  path: ['confirmPassword'],
});

type CustomerFormData = z.infer<typeof customerSchema>;
type DealerFormData = z.infer<typeof dealerSchema>;

const provinces = [
  'กรุงเทพฯ', 'เชียงใหม่', 'ภูเก็ต', 'ชลบุรี', 'นนทบุรี', 'สมุทรปราการ',
  'ปทุมธานี', 'ขอนแก่น', 'นครราชสีมา', 'สงขลา', 'เชียงราย', 'นครศรีธรรมราช',
  'อุบลราชธานี', 'พิษณุโลก', 'ระยอง', 'ลำปาง', 'ลำพูน', 'ราชบุรี', 'สระบุรี',
  'นครสวรรค์', 'ร้อยเอ็ด', 'สุรินทร์', 'อุดรธานี', 'ยะลา', 'ตรัง',
];

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'customer';
  const isDealer = type === 'dealer';

  const { register: registerUser, registerDealer } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const customerForm = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
  });

  const dealerForm = useForm<DealerFormData>({
    resolver: zodResolver(dealerSchema),
  });

  const onSubmitCustomer = async (data: CustomerFormData) => {
    try {
      setLoading(true);
      setError('');
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        role: 'customer',
      });
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก');
    } finally {
      setLoading(false);
    }
  };

  const onSubmitDealer = async (data: DealerFormData) => {
    try {
      setLoading(true);
      setError('');
      await registerDealer({
        name: data.name,
        email: data.email,
        password: data.password,
        shopName: data.shopName,
        phone: data.phone,
        address: data.address,
        province: data.province,
        lineID: data.lineID,
      });
      router.push('/dealer/dashboard');
    } catch (err: any) {
      setError(err.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Car className="h-12 w-12 text-blue-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">
            สมัครสมาชิก
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            หรือ{' '}
            <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500">
              เข้าสู่ระบบ
            </Link>
          </p>
        </div>

        {/* Type Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex space-x-4">
            <Link
              href="/register?type=customer"
              className={`flex-1 text-center py-3 rounded-lg font-semibold transition ${
                !isDealer
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ผู้ซื้อ
            </Link>
            <Link
              href="/register?type=dealer"
              className={`flex-1 text-center py-3 rounded-lg font-semibold transition ${
                isDealer
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ผู้ขาย (ร้านค้า)
            </Link>
          </div>
        </div>

        {!isDealer ? (
          <form
            onSubmit={customerForm.handleSubmit(onSubmitCustomer)}
            className="bg-white rounded-lg shadow-md p-6 space-y-4"
          >
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                <AlertCircle className="h-5 w-5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ชื่อ-นามสกุล
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...customerForm.register('name')}
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="ชื่อ-นามสกุลของคุณ"
                />
              </div>
              {customerForm.formState.errors.name && (
                <p className="mt-1 text-sm text-red-600">
                  {customerForm.formState.errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                อีเมล
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...customerForm.register('email')}
                  type="email"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="อีเมลของคุณ"
                />
              </div>
              {customerForm.formState.errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {customerForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                รหัสผ่าน
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...customerForm.register('password')}
                  type="password"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="รหัสผ่านของคุณ"
                />
              </div>
              {customerForm.formState.errors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {customerForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ยืนยันรหัสผ่าน
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...customerForm.register('confirmPassword')}
                  type="password"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="ยืนยันรหัสผ่าน"
                />
              </div>
              {customerForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">
                  {customerForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'กำลังสมัครสมาชิก...' : 'สมัครสมาชิก'}
            </button>
          </form>
        ) : (
          <form
            onSubmit={dealerForm.handleSubmit(onSubmitDealer)}
            className="bg-white rounded-lg shadow-md p-6 space-y-4"
          >
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                <AlertCircle className="h-5 w-5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ชื่อ-นามสกุล
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...dealerForm.register('name')}
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="ชื่อ-นามสกุลของคุณ"
                />
              </div>
              {dealerForm.formState.errors.name && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                อีเมล
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...dealerForm.register('email')}
                  type="email"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="อีเมลของคุณ"
                />
              </div>
              {dealerForm.formState.errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                รหัสผ่าน
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...dealerForm.register('password')}
                  type="password"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="รหัสผ่านของคุณ"
                />
              </div>
              {dealerForm.formState.errors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ยืนยันรหัสผ่าน
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...dealerForm.register('confirmPassword')}
                  type="password"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="ยืนยันรหัสผ่าน"
                />
              </div>
              {dealerForm.formState.errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="border-t pt-4 mt-4">
              <h3 className="text-lg font-semibold mb-4">ข้อมูลร้านค้า</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ชื่อร้าน
              </label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...dealerForm.register('shopName')}
                  type="text"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="ชื่อร้านค้า"
                />
              </div>
              {dealerForm.formState.errors.shopName && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.shopName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                เบอร์โทรศัพท์
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  {...dealerForm.register('phone')}
                  type="tel"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="เบอร์โทรศัพท์"
                />
              </div>
              {dealerForm.formState.errors.phone && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ที่อยู่
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <textarea
                  {...dealerForm.register('address')}
                  rows={3}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="ที่อยู่ร้านค้า"
                />
              </div>
              {dealerForm.formState.errors.address && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.address.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                จังหวัด
              </label>
              <select
                {...dealerForm.register('province')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">เลือกจังหวัด</option>
                {provinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
              {dealerForm.formState.errors.province && (
                <p className="mt-1 text-sm text-red-600">
                  {dealerForm.formState.errors.province.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Line ID (ไม่บังคับ)
              </label>
              <input
                {...dealerForm.register('lineID')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Line ID"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'กำลังสมัครสมาชิก...' : 'สมัครสมาชิก'}
            </button>

            <p className="text-sm text-gray-600 text-center">
              * การสมัครสมาชิกผู้ขายต้องรอการอนุมัติจากผู้ดูแลระบบ
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

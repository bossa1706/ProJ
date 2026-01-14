'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Car, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">รถมือหนึ่ง-มือสอง</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
              หน้าหลัก
            </Link>
            <Link href="/cars" className="text-gray-700 hover:text-blue-600 transition">
              รถยนต์ทั้งหมด
            </Link>

            {isAuthenticated ? (
              <>
                {user?.Role === 'dealer' && (
                  <Link href="/dealer/dashboard" className="text-gray-700 hover:text-blue-600 transition">
                    แดชบอร์ด
                  </Link>
                )}
                {user?.Role === 'admin' && (
                  <Link href="/admin/dashboard" className="text-gray-700 hover:text-blue-600 transition">
                    จัดการระบบ
                  </Link>
                )}
                {user?.Role === 'customer' && (
                  <Link href="/user/dashboard" className="text-gray-700 hover:text-blue-600 transition">
                    บัญชีของฉัน
                  </Link>
                )}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <User className="h-5 w-5" />
                    <span>{user?.Name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>ออกจากระบบ</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  สมัครสมาชิก
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block text-gray-700 hover:text-blue-600">
              หน้าหลัก
            </Link>
            <Link href="/cars" className="block text-gray-700 hover:text-blue-600">
              รถยนต์ทั้งหมด
            </Link>
            {isAuthenticated ? (
              <>
                {user?.Role === 'dealer' && (
                  <Link href="/dealer/dashboard" className="block text-gray-700 hover:text-blue-600">
                    แดชบอร์ด
                  </Link>
                )}
                {user?.Role === 'admin' && (
                  <Link href="/admin/dashboard" className="block text-gray-700 hover:text-blue-600">
                    จัดการระบบ
                  </Link>
                )}
                {user?.Role === 'customer' && (
                  <Link href="/user/dashboard" className="block text-gray-700 hover:text-blue-600">
                    บัญชีของฉัน
                  </Link>
                )}
                <div className="pt-4 border-t">
                  <div className="text-gray-700 mb-2">{user?.Name}</div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-red-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>ออกจากระบบ</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2 pt-4 border-t">
                <Link
                  href="/login"
                  className="block px-4 py-2 text-center text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/register"
                  className="block px-4 py-2 text-center bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  สมัครสมาชิก
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

import Link from 'next/link';
import { Car } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Car className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">รถมือหนึ่ง-มือสอง</span>
            </div>
            <p className="text-gray-400 mb-4">
              แพลตฟอร์มซื้อขายรถยนต์มือหนึ่งและมือสองที่เชื่อถือได้
              ค้นหาและเปรียบเทียบรถยนต์ได้ง่าย พร้อมบริการครบวงจร
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 รถมือหนึ่ง-มือสอง. สงวนลิขสิทธิ์
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ลิงก์ด่วน</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition">
                  หน้าหลัก
                </Link>
              </li>
              <li>
                <Link href="/cars" className="text-gray-400 hover:text-white transition">
                  รถยนต์ทั้งหมด
                </Link>
              </li>
              <li>
                <Link href="/register?type=dealer" className="text-gray-400 hover:text-white transition">
                  ขายรถกับเรา
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ช่วยเหลือ</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  เกี่ยวกับเรา
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition">
                  ติดต่อเรา
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white transition">
                  เงื่อนไขการใช้งาน
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition">
                  นโยบายความเป็นส่วนตัว
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

# ระบบซื้อขายรถยนต์มือหนึ่ง-มือสอง (Frontend)

ระบบเว็บแอปพลิเคชันสำหรับซื้อขายรถยนต์มือหนึ่งและมือสอง พัฒนาด้วย Next.js, TypeScript, และ Tailwind CSS

## คุณสมบัติ

### สำหรับผู้ซื้อ (Customer)
- ✅ ลงทะเบียนและเข้าสู่ระบบ
- ✅ ค้นหาและกรองรถยนต์ตามเงื่อนไขต่างๆ
- ✅ ดูรายละเอียดรถยนต์แบบละเอียด
- ✅ บันทึกรายการโปรด (Favorites)
- ✅ ส่งข้อความสอบถามผู้ขาย
- ✅ รีวิวและให้คะแนนร้านค้า

### สำหรับผู้ขาย (Dealer)
- ✅ ลงทะเบียนร้านค้า
- ✅ เพิ่ม/แก้ไข/ลบข้อมูลรถยนต์
- ✅ อัปโหลดรูปภาพรถยนต์
- ✅ ดูสถิติการเข้าชมและผู้สนใจ
- ✅ ดูและตอบข้อความจากลูกค้า
- ✅ ดูรีวิวจากลูกค้า

### สำหรับผู้ดูแลระบบ (Admin)
- ✅ จัดการผู้ใช้งานทั้งหมด
- ✅ อนุมัติการสมัครร้านค้า
- ✅ จัดการรายงานและเนื้อหา
- ✅ ซ่อนหรือลบรถยนต์ที่ผิดกฎ

## เทคโนโลยีที่ใช้

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Form Management**: React Hook Form + Zod
- **HTTP Client**: Axios
- **State Management**: React Context API

## การติดตั้ง

1. ติดตั้ง dependencies:
```bash
npm install
```

2. สร้างไฟล์ `.env.local` และกำหนดค่า:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

3. รัน development server:
```bash
npm run dev
```

4. เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

## โครงสร้างโปรเจกต์

```
frontend/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # หน้าหลัก (Home)
│   ├── cars/                # หน้าจัดการรถยนต์
│   │   ├── page.tsx         # รายการรถยนต์ทั้งหมด
│   │   └── [id]/            # หน้ารายละเอียดรถยนต์
│   ├── login/               # หน้าเข้าสู่ระบบ
│   ├── register/            # หน้าสมัครสมาชิก
│   ├── dealer/              # หน้าแดชบอร์ดผู้ขาย
│   │   ├── dashboard/
│   │   └── cars/
│   ├── user/                # หน้าแดชบอร์ดผู้ใช้
│   │   └── dashboard/
│   └── admin/               # หน้าแดชบอร์ดผู้ดูแล
│       └── dashboard/
├── components/              # React Components
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer
│   ├── CarCard.tsx         # Card แสดงรถยนต์
│   └── CarFilter.tsx       # Filter component
├── contexts/               # React Contexts
│   └── AuthContext.tsx     # Authentication context
├── lib/                    # Utilities และ services
│   └── api.ts              # API client
└── types/                  # TypeScript types
    └── index.ts            # Type definitions
```

## API Endpoints

ระบบเชื่อมต่อกับ Backend API ที่ `NEXT_PUBLIC_API_URL`:

- `/api/auth/*` - Authentication
- `/api/cars/*` - Car management
- `/api/dealers/*` - Dealer management
- `/api/reviews/*` - Reviews
- `/api/favorites/*` - Favorites
- `/api/leads/*` - Leads/Contacts
- `/api/admin/*` - Admin operations

## การใช้งาน

### การลงทะเบียนผู้ซื้อ
1. ไปที่หน้า `/register`
2. เลือก "ผู้ซื้อ"
3. กรอกข้อมูลและยืนยันอีเมล

### การลงทะเบียนผู้ขาย
1. ไปที่หน้า `/register?type=dealer`
2. กรอกข้อมูลส่วนตัวและข้อมูลร้านค้า
3. รอการอนุมัติจากผู้ดูแลระบบ

### การเพิ่มรถยนต์ (สำหรับผู้ขาย)
1. เข้าสู่ระบบด้วยบัญชีผู้ขาย
2. ไปที่ "แดชบอร์ด" > "รถยนต์ของฉัน"
3. คลิก "เพิ่มรถใหม่"
4. กรอกข้อมูลและอัปโหลดรูปภาพ
5. คลิก "บันทึก"

## Scripts

- `npm run dev` - รัน development server
- `npm run build` - Build สำหรับ production
- `npm run start` - รัน production server
- `npm run lint` - ตรวจสอบ code quality

## License

MIT

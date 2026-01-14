'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { carAPI, reviewAPI, favoriteAPI, leadAPI, dealerAPI } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { Car, Review, Dealer } from '@/types';
import { Calendar, Gauge, Car as CarIcon, MapPin, Phone, MessageCircle, Star, Heart, Share2 } from 'lucide-react';
import Link from 'next/link';

export default function CarDetailPage() {
  const params = useParams();
  const carId = Number(params.id);
  const { user, isAuthenticated } = useAuth();
  
  const [car, setCar] = useState<Car | null>(null);
  const [dealer, setDealer] = useState<Dealer | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactMethod, setContactMethod] = useState<'call' | 'line' | 'message'>('message');

  useEffect(() => {
    if (carId) {
      loadCarDetail();
    }
  }, [carId]);

  useEffect(() => {
    if (car?.DealerID && !dealer) {
      loadDealer();
    }
  }, [car]);

  useEffect(() => {
    if (car?.DealerID) {
      loadReviews();
    }
  }, [car]);

  useEffect(() => {
    if (isAuthenticated && user && car) {
      checkFavorite();
    }
  }, [isAuthenticated, user, car]);

  const loadCarDetail = async () => {
    try {
      setLoading(true);
      const data = await carAPI.getCarDetail(carId);
      setCar(data.car || data);
      if (data.images) {
        setCar((prev) => prev ? { ...prev, Images: data.images } : null);
      }
    } catch (error) {
      console.error('Failed to load car detail:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDealer = async () => {
    if (!car?.DealerID) return;
    try {
      const data = await dealerAPI.getDealer(car.DealerID);
      setDealer(data);
    } catch (error) {
      console.error('Failed to load dealer:', error);
    }
  };

  const loadReviews = async () => {
    if (!car?.DealerID) return;
    try {
      const data = await reviewAPI.getReviewsByDealer(car.DealerID);
      setReviews(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load reviews:', error);
    }
  };

  const checkFavorite = async () => {
    if (!user || !car) return;
    try {
      const favorites = await favoriteAPI.getFavoritesByUser(user.ID);
      const favorite = favorites.find((f: any) => f.CarID === car.ID);
      setIsFavorite(!!favorite);
    } catch (error) {
      console.error('Failed to check favorite:', error);
    }
  };

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    try {
      if (isFavorite) {
        // Remove favorite (you might need to get favorite ID first)
        // await favoriteAPI.removeFavorite(favoriteId);
        setIsFavorite(false);
      } else {
        await favoriteAPI.addFavorite(carId);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const handleContact = async () => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    try {
      await leadAPI.createLead({
        CarID: carId,
        ContactVia: contactMethod,
      });
      await carAPI.recordContact(carId, contactMethod);
      
      alert('ส่งข้อมูลติดต่อสำเร็จ!');
      setShowContactForm(false);
    } catch (error) {
      console.error('Failed to create lead:', error);
      alert('เกิดข้อผิดพลาด กรุณาลองอีกครั้ง');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.Rating, 0) / reviews.length
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">ไม่พบข้อมูลรถยนต์</h2>
          <Link href="/" className="text-blue-600 hover:underline">กลับหน้าหลัก</Link>
        </div>
      </div>
    );
  }

  const images = car.Images && car.Images.length > 0 
    ? car.Images.sort((a, b) => a.SortOrder - b.SortOrder)
    : [{ ImageURL: '/placeholder-car.jpg', ID: 0, CarID: car.ID, SortOrder: 0 }];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <Link href="/" className="text-blue-600 hover:underline">หน้าหลัก</Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link href="/cars" className="text-blue-600 hover:underline">รถยนต์</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{car.Brand} {car.ModelName}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Images */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <div className="relative h-96 bg-gray-200">
                <img
                  src={images[currentImageIndex]?.ImageURL || '/placeholder-car.jpg'}
                  alt={`${car.Brand} ${car.ModelName}`}
                  className="w-full h-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                    >
                      ‹
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <div className="p-4 grid grid-cols-6 gap-2">
                  {images.slice(0, 6).map((image, index) => (
                    <button
                      key={image.ID || index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative h-20 rounded overflow-hidden border-2 ${
                        currentImageIndex === index ? 'border-blue-600' : 'border-transparent'
                      }`}
                    >
                      <Image
                        src={image.ImageURL}
                        alt={`${car.Brand} ${car.ModelName} ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Car Details */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {car.Brand} {car.ModelName}
                  </h1>
                  <div className="text-3xl font-bold text-blue-600">
                    {formatPrice(car.Price)}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleToggleFavorite}
                    className={`p-3 rounded-full ${
                      isFavorite ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
                    } hover:bg-red-100 hover:text-red-600 transition`}
                  >
                    <Heart className={`h-6 w-6 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition">
                    <Share2 className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-t border-b">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-500">ปีผลิต</div>
                    <div className="font-semibold">{car.Year}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Gauge className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-500">เลขไมล์</div>
                    <div className="font-semibold">{car.Mileage.toLocaleString('th-TH')} กม.</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CarIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-500">ประเภท</div>
                    <div className="font-semibold">{car.CarType}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <CarIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="text-sm text-gray-500">เชื้อเพลิง</div>
                    <div className="font-semibold">{car.FuelType}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-xl font-semibold mb-4">รายละเอียด</h2>
                <div className="space-y-2 text-gray-700">
                  <p><strong>เกียร์:</strong> {car.Transmission}</p>
                  <p><strong>สี:</strong> {car.Color}</p>
                  <p><strong>สถานะ:</strong> {
                    car.Status === 'available' ? 'พร้อมขาย' :
                    car.Status === 'contacted' ? 'มีคนติดต่อ' : 'ขายแล้ว'
                  }</p>
                </div>
                {car.Description && (
                  <div className="mt-4">
                    <h3 className="font-semibold mb-2">คำอธิบาย</h3>
                    <p className="text-gray-700 whitespace-pre-line">{car.Description}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews Section */}
            {dealer && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold">รีวิวร้านค้า</h2>
                  {averageRating > 0 && (
                    <div className="flex items-center space-x-2">
                      <Star className="h-6 w-6 text-yellow-500 fill-current" />
                      <span className="text-xl font-semibold">{averageRating.toFixed(1)}</span>
                      <span className="text-gray-600">({reviews.length} รีวิว)</span>
                    </div>
                  )}
                </div>

                {reviews.length === 0 ? (
                  <p className="text-gray-600">ยังไม่มีรีวิว</p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.ID} className="border-b pb-4 last:border-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${
                                  i < review.Rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">{review.User?.Name || 'ผู้ใช้'}</span>
                        </div>
                        <p className="text-gray-700">{review.Comment}</p>
                        <p className="text-sm text-gray-500 mt-2">
                          {new Date(review.CreatedAt).toLocaleDateString('th-TH')}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Card */}
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              {dealer ? (
                <>
                  <h3 className="text-xl font-semibold mb-4">ติดต่อผู้ขาย</h3>
                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{dealer.ShopName}</p>
                      {dealer.Province && (
                        <div className="flex items-center space-x-2 text-gray-600 mt-1">
                          <MapPin className="h-4 w-4" />
                          <span>{dealer.Province}</span>
                        </div>
                      )}
                    </div>
                    {dealer.Phone && (
                      <div className="flex items-center space-x-2 text-gray-700">
                        <Phone className="h-5 w-5" />
                        <span>{dealer.Phone}</span>
                      </div>
                    )}
                    {dealer.LineID && (
                      <div className="flex items-center space-x-2 text-gray-700">
                        <MessageCircle className="h-5 w-5" />
                        <span>Line: {dealer.LineID}</span>
                      </div>
                    )}
                    {dealer.Address && (
                      <div className="text-sm text-gray-600">
                        <p>{dealer.Address}</p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setShowContactForm(!showContactForm)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mb-4"
                  >
                    ส่งข้อความสอบถาม
                  </button>

                  {showContactForm && (
                    <div className="border-t pt-4 mt-4 space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">วิธีติดต่อ</label>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="contact"
                              value="call"
                              checked={contactMethod === 'call'}
                              onChange={(e) => setContactMethod(e.target.value as 'call')}
                              className="text-blue-600"
                            />
                            <span>โทรศัพท์</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="contact"
                              value="line"
                              checked={contactMethod === 'line'}
                              onChange={(e) => setContactMethod(e.target.value as 'line')}
                              className="text-blue-600"
                            />
                            <span>Line</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input
                              type="radio"
                              name="contact"
                              value="message"
                              checked={contactMethod === 'message'}
                              onChange={(e) => setContactMethod(e.target.value as 'message')}
                              className="text-blue-600"
                            />
                            <span>ข้อความ</span>
                          </label>
                        </div>
                      </div>
                      <button
                        onClick={handleContact}
                        className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
                      >
                        ส่งข้อมูล
                      </button>
                    </div>
                  )}

                  {dealer.Phone && (
                    <a
                      href={`tel:${dealer.Phone}`}
                      className="block w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition text-center mb-2"
                    >
                      โทรเลย
                    </a>
                  )}
                </>
              ) : (
                <p className="text-gray-600">กำลังโหลดข้อมูลร้านค้า...</p>
              )}
            </div>

            {/* Stats */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <h3 className="text-lg font-semibold mb-4">สถิติการดู</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">จำนวนผู้เข้าชม:</span>
                  <span className="font-semibold">{car.Views}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">จำนวนคนติดต่อ:</span>
                  <span className="font-semibold">{car.LeadCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

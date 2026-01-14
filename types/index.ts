// Types สำหรับระบบซื้อขายรถยนต์

export interface User {
  ID: number;
  Name: string;
  Email: string;
  Role: 'customer' | 'dealer' | 'admin';
  IsActive: boolean;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface Dealer {
  ID: number;
  UserID: number;
  ShopName: string;
  Phone: string;
  LineID?: string;
  Address: string;
  Province: string;
  Latitude?: string;
  Longitude?: string;
  IsApproved: boolean;
  User?: User;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface Car {
  ID: number;
  DealerID: number;
  Brand: string;
  ModelName: string;
  Year: number;
  Mileage: number;
  Price: number;
  CarType: string; // sedan, suv, pickup
  FuelType: string;
  Transmission: string;
  Color: string;
  Description: string;
  Status: 'available' | 'contacted' | 'sold';
  Views: number;
  IsFeatured: boolean;
  CallCount: number;
  LineCount: number;
  LeadCount: number;
  IsPromoted: boolean;
  PromotedUntil?: string;
  IsHidden: boolean;
  Flagged: boolean;
  ViolationReason?: string;
  Dealer?: Dealer;
  Images?: CarImage[];
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CarImage {
  ID: number;
  CarID: number;
  ImageURL: string;
  SortOrder: number;
  CreatedAt: string;
}

export interface Lead {
  ID: number;
  CarID: number;
  DealerID: number;
  CustomerID?: number;
  ContactVia: 'call' | 'line' | 'message';
  CreatedAt: string;
}

export interface Favorite {
  ID: number;
  UserID: number;
  CarID: number;
  Car?: Car;
  CreatedAt: string;
}

export interface Review {
  ID: number;
  DealerID: number;
  UserID: number;
  Rating: number;
  Comment: string;
  User?: User;
  CreatedAt: string;
}

export interface Report {
  ID: number;
  CarID: number;
  UserID?: number;
  Reason: string;
  CreatedAt: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
}

export interface CarFilterParams {
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  carType?: string;
  fuelType?: string;
  transmission?: string;
  province?: string;
  status?: string;
  search?: string;
}

export interface CreateCarRequest {
  car: {
    DealerID: number;
    Brand: string;
    ModelName: string;
    Year: number;
    Mileage: number;
    Price: number;
    CarType: string;
    FuelType: string;
    Transmission: string;
    Color: string;
    Description: string;
  };
  images: Array<{
    ImageURL: string;
    SortOrder: number;
  }>;
}

export interface CreateReviewRequest {
  DealerID: number;
  Rating: number;
  Comment: string;
}

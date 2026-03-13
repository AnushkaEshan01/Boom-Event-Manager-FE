export interface RegisterRequest {
  businessName: string;
  industry: string;
  ownerName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone_number: string;
  address: string;
  users?: string[];
  logo?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface HotelProfile {
    hotel_name: string;
    email: string;
    appID: string;
    owner_name: string;
    industry: string;
    phone_number: string;
    address: string;
    logo: string | null;
    wristbandColor1: string;
    wristbandColor2: string;
    wristbandEventText: string;
    wristbandLogo: string | null;
    wristbandBackground: string | null;
    wristbandBackgroundPositionX: string;
    wristbandBackgroundPositionY: string;
}

export interface LoginResponse {
  access_token: string;
  hotel: HotelProfile; 
}

export interface UpdateProfileRequest {
    hotel_name?: string;
    industry?: string;
    owner_name?: string;
    phone_number?: string;
    address?: string;
    logo?: string;
    password?: string;
    confirm_password?: string;
}


export interface BillItemDto {
  event: string;
  noOfPerson: number;
  price: number;
}

export interface CreateGuestRequest {
  type: 'individual' | 'team'; 
  name: string;
  NIC: string;
  contactNumber: string;
  noOfChildren?: number;
  bill: BillItemDto[];
  paymentStatus?: 'pending' | 'paid';
}

export interface UpdateGuestRequest {
  type?: 'individual' | 'team'; 
  name?: string;
  NIC?: string;
  contactNumber?: string;
  noOfChildren?: number;
  bill?: BillItemDto[];
  paymentStatus?: 'pending' | 'paid';
}

export interface GuestProfile {
    guestID: string;
    hotelAppID: string;
    type: 'individual' | 'team';
    name: string;
    NIC: string;
    contactNumber: string;
    noOfChildren?: number;
    children?: { childID: string; qrCode: string }[]; 
    qrCode: string;
    bill: BillItemDto[];
    total: number;
    paymentStatus: 'pending' | 'paid';
    createdAt: string;
    updatedAt: string;
}
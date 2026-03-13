import axios from 'axios';
import type { RegisterRequest, LoginRequest, LoginResponse, HotelProfile, UpdateProfileRequest, CreateGuestRequest, GuestProfile, UpdateGuestRequest } from '../types/api-types';

const API_BASE_URL = 'http://localhost:8080'; 
const HOTEL_BASE = '/hotel';
const GUEST_BASE = '/guests';

const API_ROUTES = {
  REGISTER_HOTEL: `${HOTEL_BASE}/register`,
  LOGIN_HOTEL: `${HOTEL_BASE}/login`,
  GET_PROFILE: `${HOTEL_BASE}/profile`,
  UPDATE_PROFILE: `${HOTEL_BASE}/profile`,
  CREATE_GUEST: GUEST_BASE, 
  GET_ALL_GUESTS: GUEST_BASE, 
  GET_ANALYTICS: `${GUEST_BASE}/analytics/monthly`,
};

const getAuthHeaders = () => {
  const token = localStorage.getItem('accessToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, 
});


/**
 * Calls the hotel registration API.
 */
export const registerHotel = async (data: RegisterRequest) => {
  const backendPayload = {
    hotel_name: data.businessName,
    industry: data.industry,
    owner_name: data.ownerName,
    email: data.email,
    password: data.password,
    confirm_password: data.confirmPassword,
    phone_number: data.phone_number, 
    address: data.address, 
    users: data.users,
    logo: data.logo,
  };
  
  try {
    const response = await api.post(API_ROUTES.REGISTER_HOTEL, backendPayload);
    return response.data;
  } catch (error) {
    throw error; 
  }
};

/**
 * Calls the hotel login API.
 */
export const loginHotel = async (data: LoginRequest): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>(API_ROUTES.LOGIN_HOTEL, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Retrieves the full hotel profile using the stored token.
 */
export const getHotelProfile = async (): Promise<HotelProfile> => {
    try {
        const response = await api.get<HotelProfile>(API_ROUTES.GET_PROFILE, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Updates the hotel profile details.
 */
export const updateHotelProfile = async (data: UpdateProfileRequest): Promise<HotelProfile> => {
    try {
        const response = await api.patch<HotelProfile>(API_ROUTES.UPDATE_PROFILE, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Creates a new guest for the current hotel.
 */
export const createGuest = async (data: CreateGuestRequest): Promise<GuestProfile> => {
    try {
        const response = await api.post<GuestProfile>(API_ROUTES.CREATE_GUEST, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Retrieves all guests scoped to the current hotel.
 */
export const getAllGuests = async (): Promise<GuestProfile[]> => {
    try {
        const response = await api.get<GuestProfile[]>(API_ROUTES.GET_ALL_GUESTS, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Retrieves a single guest by their guestID.
 */
export const getGuestByID = async (guestID: string): Promise<GuestProfile> => {
    try {
        const response = await api.get<GuestProfile>(`${API_ROUTES.CREATE_GUEST}/${guestID}`, { 
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Retrieves a single guest by their childID.
 */
export const getGuestByChildID = async (childID: string): Promise<GuestProfile> => {
    try {
        const response = await api.get<GuestProfile>(`${API_ROUTES.CREATE_GUEST}/child/${childID}`, { 
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Updates an existing guest's details.
 */
export const updateGuestProfile = async (guestID: string, data: UpdateGuestRequest): Promise<GuestProfile> => {
    try {
        const response = await api.put<GuestProfile>(`${API_ROUTES.CREATE_GUEST}/${guestID}`, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Deletes a single guest by their guestID.
 */
export const deleteGuestByID = async (guestID: string) => {
    try {
        const response = await api.delete(`${API_ROUTES.CREATE_GUEST}/${guestID}`, { 
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Retrieves monthly analytics data for the current hotel.
 */
export const getMonthlyAnalytics = async (): Promise<any> => {
    try {
        const response = await api.get(API_ROUTES.GET_ANALYTICS, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        throw error;
    }
};


export default api;
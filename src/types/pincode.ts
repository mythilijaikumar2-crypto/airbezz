export interface CourierServiceability {
  carrier: string;
  logo: string;
  codSupported: boolean;
  estDays: string;
  prepaidCharge: number;
  codCharge: number;
}
export interface ServiceabilityResponse {
  serviceable: boolean;
  couriers: CourierServiceability[];
}
export interface NotificationRegistration {
  pincode: string;
  email: string;
}

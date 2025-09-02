
export interface RideOption {
  serviceName: 'Uber' | 'Bolt' | 'InDriver' | 'Rida';
  price: number;
  duration: number; // in minutes
  carType: string;
}

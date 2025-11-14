export interface PassengerDetails {
    name: string;
    age?: number;
    passportNumber?: string;
    seatPreference?: 'Aisle' | 'Window' | 'Any';
}

export interface Booking {
    id: string;
    flightId: string;
    passengers: PassengerDetails[];
    totalPrice: number;
    createdAt: string; // ISO 8601 format
}
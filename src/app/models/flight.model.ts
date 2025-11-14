export interface Flight {
    id: string;
    airline: string;
    flightNumber: string;
    from: string;
    to: string;
    departureTime: string; // ISO 8601 format
    arrivalTime: string; // ISO 8601 format
    durationMinutes: number;
    price: number;
    seatsAvailable: number;
    stops: number;
}
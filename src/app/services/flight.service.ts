import { Injectable } from "@angular/core";
import { delay, Observable, of } from "rxjs";
import { Flight } from "../models/flight.model";

@Injectable({
    providedIn: 'root'
})

export class FlightService {

    //   private apiUrl = 'https://api.example.com/flights';

    private flights = [
        {
            id: 'F1',
            airline: 'Airways A',
            flightNumber: 'AA101',
            from: 'Bangalore',
            to: 'Delhi',
            departureTime: '2025-11-01T08:00:00Z', // ISO 8601 format
            arrivalTime: '2025-11-01T10:30:00Z', // ISO 8601 format
            durationMinutes: 150,
            price: 6000,
            seatsAvailable: 5,
            stops: 0,
        },
        {
            id: 'F2',
            airline: 'Airways B',
            flightNumber: 'AA102',
            from: 'Bangalore',
            to: 'Delhi',
            departureTime: '2025-11-01T08:00:00Z', // ISO 8601 format
            arrivalTime: '2025-11-01T10:30:00Z', // ISO 8601 format
            durationMinutes: 190,
            price: 8000,
            seatsAvailable: 7,
            stops: 1,
        },
        {
            id: 'F3',
            airline: 'Airways C',
            flightNumber: 'AA103',
            from: 'Bangalore',
            to: 'Delhi',
            departureTime: '2025-11-01T08:00:00Z', // ISO 8601 format
            arrivalTime: '2025-11-01T10:30:00Z', // ISO 8601 format
            durationMinutes: 190,
            price: 8000,
            seatsAvailable: 8,
            stops: 1,
        },
        {
            id: 'F4',
            airline: 'Airways D',
            flightNumber: 'AA104',
            from: 'Bangalore',
            to: 'Delhi',
            departureTime: '2025-12-01T08:00:00Z', // ISO 8601 format
            arrivalTime: '2025-12-01T10:30:00Z', // ISO 8601 format
            durationMinutes: 180,
            price: 9000,
            seatsAvailable: 10,
            stops: 1,
        },
        {
            id: 'F5',
            airline: 'Airways E',
            flightNumber: 'AA105',
            from: 'Bangalore',
            to: 'Delhi',
            departureTime: '2025-11-01T08:00:00Z', // ISO 8601 format
            arrivalTime: '2025-11-01T10:30:00Z', // ISO 8601 format
            durationMinutes: 120,
            price: 6000,
            seatsAvailable: 4,
            stops: 1,
        }
    ]

    constructor() { }


    getFlightById(id: string): Observable<Flight | undefined> {
        return of(this.flights.find(flight => flight.id === id)).pipe(delay(500)); // Simulate network delay
    }

    searchFlights(from: string, to: string, date: string): Observable<Flight[]> {
        return of(this.flights.filter(flight =>
            flight.from.toLowerCase().includes(from.toLowerCase()) &&
            flight.to.toLowerCase().includes(to.toLowerCase()) &&
            flight.departureTime.startsWith(date) // Simple date match
        )).pipe(delay(500)); // Simulate network delay
    }

    reserveSeats(flightId: string, count: number): Observable<boolean> {
        const flight = this.flights.find(f => f.id === flightId);
        if (!flight || flight.seatsAvailable < count) {
            return of(false).pipe(delay(200));
        }
        flight.seatsAvailable -= count;
        return of(true).pipe(delay(200));
    }
}
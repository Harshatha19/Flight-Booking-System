import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Booking } from "../models/booking.model";

@Injectable({
    providedIn: 'root'
})

export class BookingService {
    private bookings: Booking[] = [];

    constructor() { }

    private generateSimpleId(): string {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }

    createBooking(bookingData: { flightId: string; passengers: any[]; totalPrice: number }): Observable<Booking> {
        const booking: Booking = {
            id: this.generateSimpleId(),
            flightId: bookingData.flightId,
            passengers: bookingData.passengers,
            totalPrice: bookingData.totalPrice,
            createdAt: new Date().toISOString()
        };

        this.bookings.push(booking);
        return of(booking);
    }

    getBookings(): Observable<Booking[]> {
        return of(this.bookings);
    }

    getBookingById(id: string): Observable<Booking | undefined> {
        return of(this.bookings.find(booking => booking.id === id));
    }
}

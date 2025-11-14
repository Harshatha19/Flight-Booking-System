import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Flight } from "../models/flight.model";

@Component({
    selector: 'app-flight-list',
    templateUrl: './flight-list.component.html',
    styleUrls: ['./flight-list.component.css']
})
export class FlightListComponent {
    @Input() flights: Flight[] = [];
    @Output() selectFlight = new EventEmitter<Flight>();

    trackByFlightId(index: number, flight: Flight): string {
        return flight.id;
    }

    onSelectFlight(flight: Flight): void {
        this.selectFlight.emit(flight);
    }
}
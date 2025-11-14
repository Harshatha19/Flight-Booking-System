import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from "@angular/core";
import { Flight } from "../models/flight.model";

@Component({
    selector: 'app-flight-card',
    templateUrl: './flight-card.component.html',
    styleUrls: ['./flight-card.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class FlightCardComponent {
    @Input() flight: Flight | null = null;
    @Output() select = new EventEmitter<Flight>();

    onSelect() {
        if (!this.flight) return;
        this.select.emit(this.flight);
    }
}
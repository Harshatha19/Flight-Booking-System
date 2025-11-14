import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { catchError, debounceTime, distinctUntilChanged, Observable, of, startWith, switchMap } from "rxjs";
import { Flight } from "../models/flight.model";
import { FlightService } from "../services/flight.service";

@Component({
    selector: 'app-search',
    templateUrl: './search.component.html',
    styleUrls: ['./search.component.css'],
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class SearchComponent implements OnInit {
    //Create the Reactive Form here
    form: FormGroup;
    flight$: Observable<Flight[]>;
    loading = false;
    error: string | null = null;

    constructor(private fb: FormBuilder, private flightService: FlightService) {
        this.form = this.fb.group({
            from: ['Bangalore'],
            to: ['Delhi'],
            date: ['2025-11-01']
        });
        this.flight$ = of([]);
    }

    ngOnInit(): void {
        this.flight$ = this.form.valueChanges.pipe(
            startWith(this.form.value),
            debounceTime(300),
            distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
            switchMap(value => {
                this.loading = true;
                this.error = null;
                return this.flightService.searchFlights(value.from, value.to, value.date).pipe(
                    catchError(err => {
                        this.error = 'Error fetching flights';
                        return of([]);
                    })
                );
            })
        );
        //reset loading state after each emission
        this.flight$.subscribe(() => this.loading = false);
    }

    onSelectFlight(flight: Flight): void {
        console.log('Selected flight:', flight);
        // Navigate to booking component or emit to parent
        // this.router.navigate(['/booking', flight.id]);
    }

    // ngOnDestroy(): void {
    //     this.flight$.unsubscribe();
    // }
}
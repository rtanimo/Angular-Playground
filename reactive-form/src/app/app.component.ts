import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {
  Validators,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  FormBuilder,
} from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    MatSlideToggleModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    JsonPipe,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [provideNativeDateAdapter()],
})
export class AppComponent {
  title = 'reactive-form';

  readonly range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  name = new FormControl(''); // formControl instance

  //FormGroup Instance
  fg = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl(''),
  });

  private formBuilder = inject(FormBuilder);

  // FormGroup instance
  fb = this.formBuilder.group({
    first: ['', Validators.required],
    last: [''],
  });

  // Set name value to Nancy
  public updateName(): void {
    this.name.setValue('Nancy');
  }

  // Submit FormGroup
  public onSubmit() {
    // TODO: Use EventEmitter with form value

    console.warn(this.fg.value);
  }

  // Submit FormBuilder FormGroup
  public onSubmitFb() {
    console.warn(this.fb.value);
  }
}

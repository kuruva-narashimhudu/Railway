import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-tekets',
  templateUrl: './tekets.component.html',
  styleUrls: ['./tekets.component.css']
})
export class TeketsComponent implements OnInit {
   form: FormGroup;
  selectedDate: Date;
  quick: 'tomorrow' | 'dayafter' | null = null;
  freeCancel = false;
formattedDate: any;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      from: [''],
      to: [''],
    });

    // default date = today
    this.selectedDate = new Date();
  }

  ngOnInit(): void {}

  setQuick(which: 'tomorrow' | 'dayafter') {
    const today = new Date();
    if (which === 'tomorrow') {
      const t = new Date(today);
      t.setDate(today.getDate() + 1);
      this.selectedDate = t;
      this.quick = 'tomorrow';
    } else {
      const d = new Date(today);
      d.setDate(today.getDate() + 2);
      this.selectedDate = d;
      this.quick = 'dayafter';
    }
  }

  toggleCancel(event: Event) {
    const input = event.target as HTMLInputElement;
    this.freeCancel = input.checked;
  }

  search() {
    const payload = {
      from: this.form.value.from,
      to: this.form.value.to,
      date: this.selectedDate,
      freeCancellation: this.freeCancel
    };
    // for now just log; in a real app you'd navigate or call API
    console.log('Search payload', payload);
    alert(`Searching trains:\nFrom: ${payload.from}\nTo: ${payload.to}\nDate: ${payload.date.toDateString()}\nFree cancel: ${payload.freeCancellation}`);
  }

 

}

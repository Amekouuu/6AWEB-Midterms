import { AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators'

@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, LowerCasePipe, UpperCasePipe, CurrencyPipe, SlicePipe, AsyncPipe, DecimalPipe, PercentPipe, TitleCasePipe, JsonPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  presentDate = new Date();
  time$ = interval(1000).pipe(map(val => new Date()));

  price : number = 20000;
  Fruits = ["Cabbage", "Tomato", "Potato","Kurt", "Jex"]

  title = "Warrup Dough";

  decimalNum1: number = 6;
  decimalNum2: number = 7;
}



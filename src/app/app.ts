import { Component, signal } from '@angular/core';
import { CreateStock } from "./stock/create-stock/create-stock";
import { StockList } from "./stock/stock-list/stock-list";
import { Stock } from "./model/stock";

@Component({
  selector: 'app-root',
  standalone: true, // THÊM DÒNG NÀY
  imports: [StockList, CreateStock],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('stock-market');

  public stocks!: Stock[];

  constructor() { }

  ngOnInit() {
    this.stocks = [
      new Stock('Test Stock Company', 'TSC', 85, 80, 'NASDAQ'),
      new Stock('Second Stock Company', 'SSC', 10, 20, 'NSE'),
      new Stock('Last Stock Company', 'LSC', 876, 765, 'NYSE'),
      new Stock('My New Stock', 'MNS', 244, 80, 'NASDAQ'),
    ];
  }

  onStockCreated(newStock: Stock) {
    this.stocks.push(newStock);
  }
}
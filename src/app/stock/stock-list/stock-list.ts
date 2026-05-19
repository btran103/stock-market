import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stock-service';
import { Stock } from '../../model/stock';
import { Observable } from 'rxjs';
@Component({
selector: 'app-stock-list',
standalone: true,
imports: [CommonModule],
templateUrl: './stock-list.html',
styleUrl: './stock-list.css',
})
export class StockList implements OnInit {
public stocks$: Observable<Stock[]> = new Observable();
constructor(private stockService: StockService) { }
ngOnInit() {

this.stocks$=this.stockService.getStocks();
}
onToggleFavorite(stock: Stock) {
this.stockService.toggleFavorite(stock);
}
}
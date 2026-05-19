import { Component, OnInit,Input } from '@angular/core';
import { Stock } from '../../model/stock';
@Component({
selector: 'app-stock-item',
imports: [],
templateUrl: './stock-item.html',
styleUrl: './stock-item.css',
})
export class StockItem implements OnInit {
@Input() public stock!: Stock;
constructor() {
this.stock = new Stock('', '', 0, 0, '');
}
ngOnInit() {
this.stock = new Stock('Test Stock Company', 'TSC', 85, 80, 'OTHER');
}


toggleFavorite() {
console.log('We are toggling the favorite state for this stock');
this.stock.favorite = !this.stock.favorite;
}
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock-service';

@Component({
  selector: 'app-create-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-stock.html',
  styleUrls: ['./create-stock.css']
})
export class CreateStock{

  public stock: Stock = new Stock('', '', 0, 0, 'NASDAQ');

  public message: string = '';

  constructor(
    private stockService: StockService
  ) {}

  createStock(stockForm: NgForm): void {

    if (stockForm.valid) {

      this.stockService.createStock(this.stock)
        .subscribe({

          next: (result: any) => {

            this.message = result.msg;

            this.stock = new Stock(
              '',
              '',
              0,
              0,
              'NASDAQ'
            );

            stockForm.resetForm({
              exchange: 'NASDAQ'
            });
          },

          error: (err) => {

            this.message = err.msg;
          }
        });

    } else {

      console.error('Stock form is in an invalid state');
    }
  }
}
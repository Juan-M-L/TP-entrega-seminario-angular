import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent, Product } from '../product-card-component/product-card-component';

@Component({
  selector: 'app-product-list-component',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list-component.html',
  styleUrls: ['./product-list-component.css']
})
export class ProductListComponent {
  title = 'Oportunidades';

  slides: Product[] = [
    { id: 1, name: 'Tag Heuer Carrera', movement: 'Automático, 39mm', price: 6000, image: 'WDA2112.BA0043-05.jpg' },
    { id: 2, name: 'Tag Heuer Carrera', movement: 'Automático, 39mm', price: 6000, image: 'WDA2112.BA0043-05.jpg' },
    { id: 3, name: 'Tag Heuer Carrera', movement: 'Automático, 39mm', price: 6000, image: 'WDA2112.BA0043-05.jpg' },
    { id: 4, name: 'Tag Heuer Carrera', movement: 'Automático, 39mm', price: 6000, image: 'WDA2112.BA0043-05.jpg' },
    { id: 5, name: 'Tag Heuer Carrera', movement: 'Automático, 39mm', price: 6000, image: 'WDA2112.BA0043-05.jpg' }
  ];
}
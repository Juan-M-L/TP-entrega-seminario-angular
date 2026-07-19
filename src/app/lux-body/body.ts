import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselComponent } from '../carousel-component/carousel-component';
import { ProductListComponent } from '../product-list-component/product-list-component';

@Component({
  selector: 'app-lux-body',
  standalone: true,
  imports: [CommonModule, CarouselComponent, ProductListComponent],
  templateUrl: './body.html',
  styleUrls: ['./body.css']
})
export class LuxBody {
  introTitle = 'El tiempo es nuestro activo más valioso. Vívelo con distinción.';

  introText =
    'En Lux Watches, entendemos que un reloj de lujo es mucho más que un instrumento ' +
    'para medir las horas; es el reflejo de tu historia, un símbolo de tus mayores ' +
    'logros y una obra de arte diseñada para trascender generaciones. Nos apasiona ' +
    'conectar a coleccionistas exigentes y entusiastas de la alta relojería con ' +
    'piezas icónicas que fusionan la precisión de la ingeniería suiza con la ' +
    'sofisticación del diseño contemporáneo. Desde clásicos eternos hasta las ' +
    'últimas innovaciones de las manufacturas más prestigiosas del mundo, nuestra ' +
    'selección está pensada para quienes no se conforman con lo ordinario.';
}
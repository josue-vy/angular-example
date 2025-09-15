import { Injectable } from '@angular/core';
export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  edad: number;
  imagen: string;
}
@Injectable({
  providedIn: 'root',
})
export class Products {
  private products: Product[] = [
    {
      id: 1,
      nombre: 'skipper',
      descripcion: 'Pinguino Mayor',
      edad: 20,
      imagen: 'skipper.jpg',
    },
    {
      id: 2,
      nombre: 'Cabo',
      descripcion: 'Pinguino Menor',
      edad: 17,
      imagen: 'cabo.jpg',
    },
    {
      id: 3,
      nombre: 'Kowalski',
      descripcion: 'Pinguino Alto',
      edad: 25,
      imagen: 'kowal.jpg',
    },
    {
      id: 4,
      nombre: 'Rico',
      descripcion: 'Pinguino TDA',
      edad: 40,
      imagen: 'rico.jpg',
    },
  ];
  constructor() {}
  getProducts(): Product[] {
    return this.products;
  }
}

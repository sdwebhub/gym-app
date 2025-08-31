import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  imports: [CommonModule],
  styleUrls: ['./gallery.scss']
})
export class GalleryComponent {
  images: string[] = [
    'images/gallery/gallery1.png',
    'images/gallery/gallery2.png',
    'images/gallery/gallery3.png',
    'images/gallery/gallery4.png',
    'images/gallery/gallery5.png'
  ];
}

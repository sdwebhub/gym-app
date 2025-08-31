import { Component, OnInit, OnDestroy,ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-slider.html',
  styleUrls: ['./image-slider.scss']
})
export class ImageSliderComponent implements OnInit, OnDestroy {
  images: string[] = [
    'images/slider1.webp',
    'images/slider2.jpeg',
    'images/slider3.jpg'
  ];

  currentIndex = 0;
  intervalId: any;
  isTransitioning=true;

  constructor(private cdr:ChangeDetectorRef){}

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
      this.cdr.detectChanges();
    }, 2000);
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide() {
    if (this.currentIndex < this.images.length) {
      this.currentIndex++;
    }
  }

  prevSlide() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  onTransitionEnd() {
    // when reaching the duplicate slide (last one), jump back to 0
    if (this.currentIndex === this.images.length) {
      this.isTransitioning = false;
      this.currentIndex = 0;

      // trigger reflow → then enable transition again
      setTimeout(() => {
        this.isTransitioning = true;
        this.cdr.detectChanges();
      }, 50);
    }
  }
}

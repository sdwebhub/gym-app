
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { ImageSliderComponent } from "./components/image-slider/image-slider";
import { BackgroundVideo } from "./components/background-video/background-video";
import { Programs } from "./components/programs/programs";
import { Trainers } from "./components/trainers/trainers";
import { Pricing } from "./components/pricing/pricing";
import { TestimonialsComponent } from "./components/testimonials/testimonials";
import { GalleryComponent } from "./components/gallery/gallery";
import { Contact } from "./components/contact/contact";
import { Footer } from "./components/footer/footer";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, Header, ImageSliderComponent, BackgroundVideo,
    Programs, Trainers, Pricing, TestimonialsComponent,
    GalleryComponent, Contact, Footer, CommonModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('gym');
}

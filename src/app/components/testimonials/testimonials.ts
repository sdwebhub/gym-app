import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-testimonial',
  standalone: true,
   imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrls: ['./testimonials.scss']
})
// export class TestimonialsComponent {
//   testimonials = [
//     {
//       name: 'John Doe',
//       role: 'Software Engineer',
//       message: 'This program transformed my fitness journey. The trainers are world-class!',
//       image: 'images/clients/image1.jpeg',
//       rating: 5
//     },
//     {
//       name: 'Emily Carter',
//       role: 'Marketing Manager',
//       message: 'The cardio sessions are fun and super effective. I lost 7kg in 2 months!',
//       image: 'images/clients/image2.jpg',
//       rating: 4
//     },
//     {
//       name: 'Michael Smith',
//       role: 'Entrepreneur',
//       message: 'The weight training plans are structured and motivating. Highly recommended!',
//       image: 'images/clients/image3.avif',
//       rating: 5
//     },
//     {
//       name: 'Sophia Johnson',
//       role: 'Doctor',
//       message: 'I love how professional and friendly the trainers are. Best decision ever!',
//       image: 'images/clients/image4.avif',
//       rating: 5
//     }
//   ];

//   getStars(rating: number) {
//     return Array(rating).fill(0);
//   }
// }

export class TestimonialsComponent {
  testimonials = [
    { name: 'John Doe', text: 'This gym changed my life!' },
    { name: 'Sarah Smith', text: 'Great trainers and amazing facilities!' },
    { name: 'Mike Johnson', text: 'Affordable and professional.' },
    { name: 'Emma Wilson', text: 'Best decision I made for my health.' },
    { name: 'David Brown', text: 'Feels like family here.' }
  ];
}
import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAnimateOnScroll]'
})
export class AnimateOnScroll implements OnInit {
  @Input('appAnimateOnScroll') animationClass!: string;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.renderer.addClass(this.el.nativeElement, this.animationClass);
            } else {
              this.renderer.removeClass(this.el.nativeElement, this.animationClass);
            }
          });
        },
        {
          threshold: 0.5, // 👈 element should be 20% visible before animating
        }
      );

      observer.observe(this.el.nativeElement);
    } else {
      this.renderer.addClass(this.el.nativeElement, this.animationClass);
    }
  }
}

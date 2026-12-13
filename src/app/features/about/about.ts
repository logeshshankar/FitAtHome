import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  HOME_STATS,
  HOW_IT_WORKS,
  TESTIMONIALS,
  WHY_FITATHOME,
} from '../../core/data/content.data';
import { IMAGES } from '../../core/data/media.data';
import { IconComponent } from '../../shared/components/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, RevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  readonly stats = HOME_STATS;
  readonly values = WHY_FITATHOME;
  readonly steps = HOW_IT_WORKS;
  readonly testimonials = TESTIMONIALS;
  readonly images = IMAGES;
  readonly year = new Date().getFullYear();
}

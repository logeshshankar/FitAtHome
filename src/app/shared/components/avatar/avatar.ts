import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (src()) {
      <img class="avatar" [src]="src()" [alt]="name() + ' profile photo'" [style.width.px]="size()" [style.height.px]="size()" />
    } @else {
      <span
        class="avatar avatar--initials"
        [style.width.px]="size()"
        [style.height.px]="size()"
        [style.background]="background()"
        [style.font-size.px]="size() * 0.34"
        aria-hidden="true"
      >
        {{ initials() }}
      </span>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        flex: 0 0 auto;
      }

      .avatar {
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid rgba(255, 255, 255, 0.85);
      }

      .avatar--initials {
        display: grid;
        place-items: center;
        color: var(--dark);
        font-family: var(--font-display);
        font-weight: 700;
        letter-spacing: -0.02em;
        border: 2px solid rgba(255, 255, 255, 0.7);
      }
    `,
  ],
})
export class AvatarComponent {
  readonly name = input('');
  readonly src = input<string | null>(null);
  readonly size = input(40);

  readonly initials = computed(() =>
    this.name()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join(''),
  );

  readonly background = computed(() => {
    const value = this.name() || 'Fit At Home';
    let hash = 0;
    for (let index = 0; index < value.length; index += 1) {
      hash = value.charCodeAt(index) + ((hash << 5) - hash);
    }
    const palettes = ['#b7f34a', '#d9c6a5', '#c9d8c0', '#c5d6e2', '#e6cfd0', '#d9d2f0'];
    return palettes[Math.abs(hash) % palettes.length];
  });
}

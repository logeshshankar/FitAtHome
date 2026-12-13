import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="lost">
      <div class="lost__glow" aria-hidden="true"></div>
      <div class="lost__card">
        <span class="lost__code">404</span>
        <span class="lost__icon"><app-icon name="search" [size]="26" /></span>
        <h1>That page took a rest day.</h1>
        <p>
          The link may be old, mistyped or point to something that has moved. Everything useful is
          still one click away.
        </p>

        <div class="lost__actions">
          <a class="btn btn--primary" routerLink="/">
            <app-icon name="house" [size]="17" /> Back home
          </a>
          <a class="btn btn--outline" routerLink="/workouts">
            <app-icon name="dumbbell" [size]="16" /> Workout library
          </a>
        </div>

        <div class="lost__links">
          <a routerLink="/daily-pose">Today’s pose</a>
          <span aria-hidden="true">·</span>
          <a routerLink="/programs">Programs</a>
          <span aria-hidden="true">·</span>
          <a routerLink="/challenges">Challenges</a>
          <span aria-hidden="true">·</span>
          <a routerLink="/about">About us</a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .lost {
        position: relative;
        display: grid;
        place-items: center;
        min-height: 78vh;
        padding: clamp(40px, 7vw, 90px) 20px;
        overflow: hidden;
        background:
          radial-gradient(60% 70% at 50% 0%, rgba(183, 243, 74, 0.14) 0%, transparent 60%),
          var(--bg);
      }

      .lost__glow {
        position: absolute;
        top: -280px;
        width: 680px;
        height: 680px;
        border: 1px solid rgba(23, 23, 23, 0.06);
        border-radius: 50%;
        pointer-events: none;

        &::after {
          content: '';
          position: absolute;
          inset: 90px;
          border: 1px solid rgba(23, 23, 23, 0.05);
          border-radius: 50%;
        }
      }

      .lost__card {
        position: relative;
        z-index: 2;
        width: min(620px, 100%);
        padding: clamp(30px, 5vw, 54px);
        border: 1px solid var(--border);
        border-radius: 32px;
        background: rgba(255, 255, 255, 0.86);
        text-align: center;
        box-shadow: var(--shadow-md);
        backdrop-filter: blur(10px);

        h1 {
          margin-top: 8px;
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          letter-spacing: -0.045em;
        }

        > p {
          max-width: 46ch;
          margin: 12px auto 0;
          color: var(--muted);
          font-size: 0.9rem;
          line-height: 1.7;
        }
      }

      .lost__code {
        display: block;
        color: #dfe3d4;
        font-family: var(--font-display);
        font-size: clamp(4rem, 12vw, 7rem);
        font-weight: 700;
        letter-spacing: -0.06em;
        line-height: 0.85;
      }

      .lost__icon {
        display: grid;
        place-items: center;
        width: 58px;
        height: 58px;
        margin: 18px auto 0;
        border-radius: 18px;
        background: var(--dark);
        color: var(--lime);
      }

      .lost__actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;
        margin-top: 26px;
      }

      .lost__links {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        margin-top: 24px;
        padding-top: 18px;
        border-top: 1px solid var(--border);
        color: #b3b6ab;
        font-size: 0.72rem;

        a {
          color: #7c7f74;
          font-weight: 600;

          &:hover {
            color: var(--dark);
          }
        }
      }

      @media (max-width: 480px) {
        .lost__actions .btn {
          flex: 1 1 100%;
        }
      }
    `,
  ],
})
export class NotFoundPage {}

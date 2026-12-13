import { Injectable, computed, inject, signal } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { StorageService } from './storage.service';
import { ToastService } from './toast.service';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

const DISMISS_WINDOW = 14 * 24 * 60 * 60 * 1000;

@Injectable({ providedIn: 'root' })
export class PwaService {
  private readonly storage = inject(StorageService);
  private readonly toast = inject(ToastService);
  private readonly swUpdate = inject(SwUpdate, { optional: true });

  readonly updateReady = signal(false);
  readonly updating = signal(false);
  readonly installing = signal(false);
  readonly canInstall = signal(false);
  readonly isInstalled = signal(this.detectInstalled());
  readonly isIos = signal(this.detectIos());

  private readonly dismissedAt = signal(this.storage.read<number>('pwa-install-dismissed', 0));
  private deferredPrompt: BeforeInstallPromptEvent | null = null;

  readonly installDismissed = computed(() => Date.now() - this.dismissedAt() < DISMISS_WINDOW);

  readonly installAvailable = computed(
    () => this.canInstall() && !this.isInstalled() && !this.installDismissed(),
  );

  constructor() {
    if (typeof window === 'undefined') return;

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.deferredPrompt = event as BeforeInstallPromptEvent;
      this.canInstall.set(true);
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPrompt = null;
      this.canInstall.set(false);
      this.isInstalled.set(true);
      this.toast.success('FitAtHome is installed. Open it from your home screen or dock.');
    });

    this.watchDisplayMode();

    if (this.swUpdate?.isEnabled) {
      this.swUpdate.versionUpdates.subscribe((event) => {
        if (event.type === 'VERSION_READY') {
          this.updateReady.set(true);
        }
      });

      this.swUpdate.unrecoverable.subscribe(() => {
        document.location.reload();
      });

      this.watchForUpdates();
    }
  }

  async install(): Promise<void> {
    if (this.isInstalled()) {
      this.toast.info('FitAtHome is already installed on this device.');
      return;
    }

    if (this.deferredPrompt) {
      const prompt = this.deferredPrompt;
      this.deferredPrompt = null;
      this.installing.set(true);
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome !== 'accepted') {
          this.canInstall.set(false);
        }
      } finally {
        this.installing.set(false);
      }
      return;
    }

    if (this.isIos()) {
      this.toast.info('Tap the Share button, then “Add to Home Screen” to install FitAtHome.');
      return;
    }

    this.toast.info('Open your browser menu and choose “Install app” or “Add to Home screen”.');
  }

  dismissInstall(): void {
    this.dismissedAt.set(Date.now());
    this.storage.write('pwa-install-dismissed', this.dismissedAt());
    this.canInstall.set(false);
  }

  dismissUpdate(): void {
    this.updateReady.set(false);
  }

  async refresh(): Promise<void> {
    if (this.updating()) return;

    this.updating.set(true);
    try {
      await this.swUpdate?.activateUpdate();
    } catch {
      // Reloading still picks up the latest app shell when an update is ready.
    } finally {
      document.location.reload();
    }
  }

  private detectInstalled(): boolean {
    if (typeof window === 'undefined') return false;
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
    const iosStandalone =
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    return standalone || iosStandalone;
  }

  private detectIos(): boolean {
    if (typeof window === 'undefined') return false;
    const userAgent = window.navigator.userAgent;
    return (
      /iphone|ipad|ipod/i.test(userAgent) ||
      (/macintosh/i.test(userAgent) && window.navigator.maxTouchPoints > 1)
    );
  }

  private watchDisplayMode(): void {
    const query = window.matchMedia?.('(display-mode: standalone)');
    if (!query) return;

    const update = () => this.isInstalled.set(this.detectInstalled());
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', update);
    }
  }

  private watchForUpdates(): void {
    let lastCheck = 0;

    const check = () => {
      if (document.visibilityState !== 'visible') return;
      if (Date.now() - lastCheck < 10 * 60 * 1000) return;

      lastCheck = Date.now();
      void this.swUpdate?.checkForUpdate().catch(() => undefined);
    };

    window.setInterval(check, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', check);
  }
}

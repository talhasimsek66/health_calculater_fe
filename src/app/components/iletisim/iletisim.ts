import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-iletisim',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './iletisim.html',
  styleUrl: './iletisim.css',
})
export class IletisimComponent implements AfterViewInit {
  // Kişisel bilgiler
  adSoyad = 'Talha Burak Şimşek';
  unvan   = 'Stajyer';
  email   = 'talhaburaksimsek@outlook.com';
  telefon = '+90 553 781 34 66';
  adres   = 'İstanbul, Türkiye';

  web     = 'https://example.com';
  github  = 'https://github.com/talhasimsek66';
  linkedin= 'https://www.linkedin.com/in/talha-burak-%C5%9Fim%C5%9Fek-b476a8228/';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async kopyala(text: string) {
    try {
      if (isPlatformBrowser(this.platformId) && navigator?.clipboard) {
        await navigator.clipboard.writeText(text || '');
        this.toast('Kopyalandı ✔');
      } else {
        // Eski tarayıcı/fallback
        const ta = document.createElement('textarea');
        ta.value = text || '';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        this.toast('Kopyalandı ✔');
      }
    } catch {
      this.toast('Kopyalanamadı!');
    }
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Sayfada görünce yumuşak giriş animasyonu
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach(el => io.observe(el));
  }

  private toast(message: string) {
    const el = document.getElementById('copyToast');
    if (!el) {
      // Toast elementi yoksa alert ile yedekle
      alert(message);
      return;
    }
    el.textContent = message;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 1400);
  }
}

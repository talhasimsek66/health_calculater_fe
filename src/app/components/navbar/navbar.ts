import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  url = "";


ngOnInit(): void {
this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(e => {
      this.url = e.urlAfterRedirects;
    });
  }


  currentColor(): string {
  const u = this.url ?? '';

  if (u.startsWith('/iletisim'))        return '#6366f1'; // mor
  if (u.startsWith('/stress-meter'))    return '#0D6EFD'; // yeşil
  if (u.startsWith('/fee-calculator'))        return '#20c997'; // kırmızı
  if (u.startsWith('/cancer-calculator'))        return '#6f42c1';

  return '#334155'; // default (slate)
}

}
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

/** Route data of a game that is a website of its own, in public/games. */
export type GameData = { name: string; folder: string };

@Component({
  selector: 'app-game',
  imports: [MatButton],
  templateUrl: './game.html',
  styleUrl: './game.sass',
})
export class Game {
  private readonly frame = viewChild.required<ElementRef<HTMLIFrameElement>>('frame');
  protected readonly game = inject(ActivatedRoute).snapshot.data as GameData;
  // Safe to trust: the folder comes from our own routes, never from the URL.
  protected readonly src = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `games/${this.game.folder}/index.html`,
  );

  /** Of games that can be downloaded, see tools/pack-games.mjs. The others do not tell theirs. */
  protected readonly version = signal<string | null>(null);

  protected loaded() {
    const page = this.frame().nativeElement.contentDocument;
    const meta = page?.querySelector<HTMLMetaElement>('meta[name=version]');
    this.version.set(meta?.content ?? null);
    this.focus();
  }

  /** Without the focus, the game would not get any keys. */
  protected focus() {
    this.frame().nativeElement.focus();
  }

  protected fullscreen() {
    this.focus();
    return this.frame().nativeElement.requestFullscreen();
  }
}

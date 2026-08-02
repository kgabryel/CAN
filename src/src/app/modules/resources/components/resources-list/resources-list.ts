import { NgClass } from '@angular/common';
import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  HostListener,
  signal,
  Signal,
  viewChild,
  WritableSignal,
} from '@angular/core';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { Store } from '@ngrx/store';

import { ProfessionResource, ResourceId } from '../../../../core/models/profession-resource';
import { State } from '../../../../core/store/reducers';
import { selectCurrentResourceId, selectAllResources } from '../../../../core/store/selectors';
import { TextButton } from '../../../layout/components/text-button/text-button';
import { SelectButton } from '../select-button/select-button';

@Component({
  imports: [SelectButton, NgClass, MatMenuTrigger, MatMenu, TextButton],
  selector: 'resources-resources-list',
  standalone: true,
  styleUrl: './resources-list.scss',
  templateUrl: './resources-list.html',
})
export class ResourcesList implements AfterViewInit {
  public resources: Signal<ProfessionResource[]>;
  public resourceId: Signal<ResourceId | null>;

  public mobileMenu: WritableSignal<boolean>;
  private desktopMenu: Signal<ElementRef> = viewChild.required<ElementRef>('desktopMenu');

  public constructor(store: Store<State>) {
    this.resources = store.selectSignal(selectAllResources);
    this.resourceId = store.selectSignal(selectCurrentResourceId);
    this.mobileMenu = signal(false);
    effect(() => {
      this.resources();

      void Promise.resolve().then(() => this.selectMenu());
    });
  }

  @HostListener('window:resize')
  public onResize(): void {
    this.selectMenu();
  }

  public ngAfterViewInit(): void {
    this.selectMenu();
  }

  private selectMenu(): void {
    const parent = this.desktopMenu().nativeElement;
    const children = parent.children;
    let totalWidth = 0;

    for (const child of children) {
      totalWidth += child.offsetWidth;
    }
    this.mobileMenu.set(this.desktopMenu().nativeElement.offsetWidth < totalWidth);
  }
}

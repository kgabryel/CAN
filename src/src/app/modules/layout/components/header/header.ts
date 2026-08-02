import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';

import { AddButton } from '../../../resources/components/add-button/add-button';
import { ResourcesList } from '../../../resources/components/resources-list/resources-list';

@Component({
  imports: [MatToolbar, AddButton, ResourcesList, MatIcon, MatToolbarRow],
  selector: 'layout-header',
  standalone: true,
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {}

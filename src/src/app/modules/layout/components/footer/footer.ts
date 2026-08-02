import { Component } from '@angular/core';
import { MatToolbar, MatToolbarRow } from '@angular/material/toolbar';

import { TextButton } from '../text-button/text-button';

@Component({
  imports: [MatToolbar, MatToolbarRow, TextButton],
  selector: 'layout-footer',
  standalone: true,
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {}

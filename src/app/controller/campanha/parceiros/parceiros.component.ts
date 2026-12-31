import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { CardSearchComponent } from '@app/components/card-search/card-search.component';
import { ParceiroService } from '@app/service/parceiro.service';
import { MatIcon } from '@angular/material/icon';
import { CombonautasBase } from '@app/components/combonautas-base';

@Component({
  selector: 'app-parceiros',
  standalone: true,
  imports: [CardSearchComponent, MatCard, MatCardTitle, MatCardContent, NgFor, MatIcon],
  templateUrl: './parceiros.component.html',
  styleUrl: './parceiros.component.scss',
})
export class ParceirosComponent extends CombonautasBase {
  constructor(readonly service: ParceiroService) {
    super();
  }
}

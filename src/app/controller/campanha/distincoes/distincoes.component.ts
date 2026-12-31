import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { CardSearchComponent } from '@app/components/card-search/card-search.component';
import { DistincaoFacadeService } from '@app/service/distincao.facade.service';
import { MatIcon } from '@angular/material/icon';
import { CombonautasBase } from '@app/components/combonautas-base';

@Component({
  selector: 'app-distincoes',
  standalone: true,
  imports: [CardSearchComponent, MatCard, MatCardTitle, MatCardContent, MatTab, MatTabGroup, NgFor, NgIf, MatIcon],
  templateUrl: './distincoes.component.html',
  styleUrl: './distincoes.component.scss',
})
export class DistincoesComponent extends CombonautasBase {
  constructor(readonly service: DistincaoFacadeService) {
    super();
  }
}

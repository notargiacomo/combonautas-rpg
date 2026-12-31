import { Component } from '@angular/core';
import { FamiliarService } from '@app/service/familiar.service';
import { CardSearchComponent } from '@app/components/card-search/card-search.component';
import { MatCard, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { CombonautasBase } from '@app/components/combonautas-base';

@Component({
  selector: 'app-familiares',
  imports: [CardSearchComponent, MatCard, MatCardTitle, MatCardContent, MatIcon],
  templateUrl: './familiares.component.html',
  styleUrl: './familiares.component.scss',
})
export class FamiliaresComponent extends CombonautasBase {
  constructor(readonly service: FamiliarService) {
    super();
  }
}

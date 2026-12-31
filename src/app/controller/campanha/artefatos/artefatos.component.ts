import { Component } from '@angular/core';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { CardSearchComponent } from '@app/components/card-search/card-search.component';
import { ArtefatosService } from '@app/service/artefato.service';
import { MatIcon } from '@angular/material/icon';
import { CombonautasBase } from '@app/components/combonautas-base';

@Component({
  selector: 'app-artefatos',
  standalone: true,
  imports: [CardSearchComponent, MatCard, MatCardTitle, MatCardContent, MatIcon],
  templateUrl: './artefatos.component.html',
  styleUrl: './artefatos.component.scss',
})
export class ArtefatosComponent extends CombonautasBase {
  constructor(readonly service: ArtefatosService) {
    super();
  }
}

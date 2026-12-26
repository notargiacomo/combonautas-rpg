import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

import { Classe } from '@app/model/classe';
import { Origem } from '@app/model/origem';
import { Raca } from '@app/model/raca';
import { Deus } from '@app/model/deus';

import { ClasseService } from '@app/service/classe.service';
import { OrigemService } from '@app/service/origem.service';
import { RacaService } from '@app/service/raca.service';
import { DeusService } from '@app/service/deus.service';
import { PoderService } from '@app/service/poder.service';

import { RacaFacadeService } from '@app/service/raca.facade.service';
import { ClasseFacadeService } from '@app/service/classe.facade.service';

import { Referencia } from '@app/enum/referencia.enum';

@Component({
  selector: 'app-personagem-aleatorio',
  imports: [
    NgFor,
    NgIf,
    MatDividerModule,
    MatCardModule,
    MatButtonModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatTabsModule,
    MatCheckboxModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './personagem-aleatorio.component.html',
  styleUrl: './personagem-aleatorio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonagemAleatorioComponent implements OnInit {
  readonly panelOpenState = signal(false);

  formulario!: FormGroup;

  racaIndex!: number;
  origemIndex!: number;
  classeIndex!: number;
  deusIndex!: number;

  racas!: Raca[];
  origens!: Origem[];
  classes!: Classe[];
  deuses!: Deus[];

  personagem_nimb!: string;

  gerou = false;
  isMobile = false;

  // SHUFFLE BAGS
  private racasBag: number[] = [];
  private origensBag: number[] = [];
  private classesBag: number[] = [];
  private deusesBag: number[] = [];

  // Estado do checkbox
  get excluiDB(): boolean {
    return this.formulario?.get('excluiDB')?.value === true;
  }

  constructor(
    private readonly racaFacadeService: RacaFacadeService,
    private readonly racaService: RacaService,
    private readonly origemService: OrigemService,
    private readonly classeFacadeService: ClasseFacadeService,
    private readonly classeService: ClasseService,
    private readonly deusService: DeusService,
    private readonly poderService: PoderService,
    private cdr: ChangeDetectorRef,
    private breakpointObserver: BreakpointObserver,
    private fb: FormBuilder
  ) {
    this.breakpointObserver.observe([Breakpoints.Handset]).subscribe(result => {
      this.isMobile = result.matches;
      this.cdr.markForCheck();
    });
  }

  // =========================
  // INICIALIZAÇÃO
  // =========================

  ngOnInit() {
    this.formulario = this.fb.group({
      excluiDB: [false],
    });

    // Monitora alterações no checkbox
    this.formulario.get('excluiDB')!.valueChanges.subscribe(() => {
      this.gerou = false;

      this.carregaRacas();
      this.carregaOrigens();
      this.carregaClasses();
      this.carregaDeuses();

      this.cdr.markForCheck();
    });

    // Carregamento inicial
    this.carregaRacas();
    this.carregaOrigens();
    this.carregaClasses();
    this.carregaDeuses();
  }

  // =========================
  // SHUFFLE BAG CORE
  // =========================

  private criarBag(length: number): number[] {
    const bag = Array.from({ length }, (_, i) => i);

    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [bag[i], bag[j]] = [bag[j], bag[i]];
    }

    return bag;
  }

  private sortearDaBag(bag: number[], length: number): number {
    if (bag.length === 0) {
      bag.push(...this.criarBag(length));
    }

    return bag.pop()!;
  }

  // =========================
  // RANDOMIZER PRINCIPAL
  // =========================

  rezarPraNimb() {
    if (!this.racas?.length || !this.origens?.length || !this.classes?.length) {
      return;
    }

    this.racaIndex = this.sortearDaBag(this.racasBag, this.racas.length);

    this.origemIndex = this.sortearDaBag(this.origensBag, this.origens.length);

    this.classeIndex = this.sortearDaBag(this.classesBag, this.classes.length);

    if (this.deuses?.length) {
      this.deusIndex = this.sortearDaBag(this.deusesBag, this.deuses.length);
    }

    this.gerou = true;

    this.cdr.detectChanges();
  }

  khalmyrTaDeOlho() {
    this.gerou = false;

    this.cdr.detectChanges();
  }

  gereRaca() {
    this.racaIndex = this.sortearDaBag(this.racasBag, this.racas.length);
  }

  gereOrigem() {
    this.origemIndex = this.sortearDaBag(this.origensBag, this.origens.length);
  }

  gereClasse() {
    this.classeIndex = this.sortearDaBag(this.classesBag, this.classes.length);
  }

  // =========================
  // LOADERS
  // =========================

  carregaRacas() {
    this.racaService.listar(null).subscribe({
      next: response => {
        this.racas = this.excluiDB ? response.filter(raca => raca.referencias !== Referencia.DB) : response;

        this.racasBag = [];

        this.cdr.markForCheck();
      },

      error: error => console.log(error),
    });
  }

  carregaOrigens() {
    this.origemService.listar(null).subscribe({
      next: response => {
        this.origens = this.excluiDB ? response.filter(origem => origem.referencias !== Referencia.DB) : response;

        this.origensBag = [];

        this.cdr.markForCheck();
      },

      error: error => console.log(error),
    });
  }

  carregaClasses() {
    this.classeService.listar(null).subscribe({
      next: response => {
        this.classes = this.excluiDB ? response.filter(classe => classe.referencias !== Referencia.DB) : response;

        this.classesBag = [];

        this.cdr.markForCheck();
      },

      error: error => console.log(error),
    });
  }

  carregaDeuses() {
    this.deusService.listar(null).subscribe({
      next: response => {
        this.deuses = response;

        this.deusesBag = [];

        this.cdr.markForCheck();
      },

      error: error => console.log(error),
    });
  }

  // =========================
  // FACADE LOADERS
  // =========================

  carregarAbasClasse(classe: Classe) {
    this.classeFacadeService.recuperaHabilidades(classe);

    this.classeFacadeService.recuperaPoderes(classe);

    return classe;
  }

  carregarAbasRacas(raca: Raca) {
    this.racaFacadeService.abrirHistoria(raca);

    this.racaFacadeService.recuperaHabilidades(raca);

    this.racaFacadeService.recuperaPoderes(raca);

    return raca;
  }
}

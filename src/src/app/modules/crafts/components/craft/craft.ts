import { Component, computed, DestroyRef, input, InputSignal, OnInit, Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { filter } from 'rxjs';

import { dialogConfig } from '../../../../core/config/dialog.config';
import { Craft as CraftModel } from '../../../../core/models/craft';
import { CraftIngredient } from '../../../../core/models/craft-ingredient';
import { Ingredient, IngredientId } from '../../../../core/models/ingredient';
import { ProfessionResource } from '../../../../core/models/profession-resource';
import { CraftCalculatorService } from '../../../../core/services/craft-calculator.service';
import * as CraftsActions from '../../../../core/store/actions/crafts.actions';
import { State } from '../../../../core/store/reducers';
import { selectIngredientsByCraft } from '../../../../core/store/selectors';
import { IconButton } from '../../../layout/components/icon-button/icon-button';
import { TextButton } from '../../../layout/components/text-button/text-button';
import { PricePipe } from '../../pipes/price-pipe';
import { CraftFormModal, FormData as CraftFormData } from '../craft-form-modal/craft-form-modal';
import {
  FormData as IngredientFormData,
  IngredientFormModal,
} from '../ingredient-form-modal/ingredient-form-modal';

@Component({
  imports: [TextButton, PricePipe, IconButton],
  providers: [PricePipe],
  selector: 'crafts-craft',
  standalone: true,
  styleUrl: './craft.scss',
  templateUrl: './craft.html',
})
export class Craft implements OnInit {
  public readonly craft: InputSignal<CraftModel> = input.required<CraftModel>();
  public readonly resource: InputSignal<ProfessionResource> = input.required<ProfessionResource>();
  private dialog: MatDialog;
  private readonly store: Store<State>;
  private pricePipe: PricePipe;
  private destroyRef: DestroyRef;
  private craftCalculator: CraftCalculatorService;
  private ingredientsMap!: Signal<Map<IngredientId, Ingredient>>;

  public constructor(
    dialog: MatDialog,
    store: Store<State>,
    pricePipe: PricePipe,
    destroyRef: DestroyRef,
  ) {
    this.dialog = dialog;
    this.store = store;
    this.pricePipe = pricePipe;
    this.destroyRef = destroyRef;
    this.craftCalculator = new CraftCalculatorService(this.store, this.craft);
  }

  public ngOnInit(): void {
    this.ingredientsMap = computed(() => {
      const ingredientsSignal = this.store.selectSignal(selectIngredientsByCraft(this.craft()));

      return new Map(ingredientsSignal().map((i: Ingredient) => [i.id, i]));
    });
  }

  public openAddModal(): void {
    const dialogRef = this.dialog.open(IngredientFormModal, dialogConfig({ craft: this.craft() }));
    dialogRef
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((data: IngredientFormData | undefined) => data !== undefined),
      )
      .subscribe((data: IngredientFormData) =>
        this.store.dispatch(
          CraftsActions.addIngredient({
            craftId: this.craft().id,
            ingredient: {
              amount: data.amount,
              ingredient: data.ingredientId,
            },
          }),
        ),
      );
  }

  public getIngredient(id: IngredientId): Ingredient {
    return this.ingredientsMap().get(id)!;
  }

  public getIngredientPrice(id: IngredientId, amount: number): string {
    const ingredient = this.getIngredient(id);

    if (ingredient.price === null) {
      return '';
    }

    return `- ${this.pricePipe.transform(ingredient.price * amount)}`;
  }

  public getCost(): number | null {
    return this.craftCalculator.getCost();
  }

  public getProfit(): number | null {
    return this.craftCalculator.getProfit();
  }

  public getROI(): string {
    return this.craftCalculator.getROI();
  }

  public getUnitResourceValue(): number | null {
    const profit = this.getProfit();

    if (profit === null) {
      return null;
    }

    return profit / this.craft().resourceAmount;
  }

  public deleteIngredient(id: IngredientId): void {
    this.store.dispatch(
      CraftsActions.removeIngredient({ craftId: this.craft().id, ingredient: id }),
    );
  }

  public deleteCraft(): void {
    this.store.dispatch(CraftsActions.remove({ craftId: this.craft().id }));
  }

  public openEditModal(craftIngredient: CraftIngredient): void {
    const dialogRef = this.dialog.open(
      IngredientFormModal,
      dialogConfig({
        craft: this.craft(),
        craftIngredient: {
          amount: craftIngredient.amount,
          ingredient: this.getIngredient(craftIngredient.ingredient),
        },
      }),
    );

    dialogRef
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((data: IngredientFormData | undefined) => data !== undefined),
      )
      .subscribe((data: IngredientFormData) =>
        this.store.dispatch(
          CraftsActions.updateIngredient({
            craftId: this.craft().id,
            newValue: {
              amount: data.amount,
              ingredient: data.ingredientId,
            },
            oldId: craftIngredient.ingredient,
          }),
        ),
      );
  }

  public openEditCraftModal(): void {
    const dialogRef = this.dialog.open(
      CraftFormModal,
      dialogConfig({
        craft: {
          craftId: this.craft().id,
          name: this.craft().name,
          resourceAmount: this.craft().resourceAmount,
          salePrice: this.craft().salePrice,
        },
        resource: this.resource(),
      }),
    );
    dialogRef
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((data: CraftFormData | undefined) => data !== undefined),
      )
      .subscribe((data: CraftFormData) =>
        this.store.dispatch(
          CraftsActions.updateProperties({
            craftId: this.craft().id,
            name: data.name,
            resourceAmount: data.resourceAmount,
            salePrice: data.salePrice,
          }),
        ),
      );
  }
}

import { CraftIngredient } from './craft-ingredient';

export interface Craft {
  id: CraftId;
  name: string;
  salePrice: number;
  ingredients: CraftIngredient[];
  resourceAmount: number;
}

export type CraftId = string;

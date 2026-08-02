export interface Ingredient {
  id: IngredientId;
  name: string;
  price: number | null;
}

export type IngredientId = string;

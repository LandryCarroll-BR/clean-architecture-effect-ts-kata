import { Context, Layer, Ref } from "effect";

export type CreateRecipeViewModelData = {
  createdRecipe?: {
    id: string;
    name: string;
  };
};

export class CreateRecipeViewModel extends Context.Tag("CreateRecipeViewModel")<
  CreateRecipeViewModel,
  Ref.Ref<CreateRecipeViewModelData>
>() {}

export const CreateRecipeViewModelState = Layer.effect(
  CreateRecipeViewModel,
  Ref.make({} satisfies CreateRecipeViewModelData),
);

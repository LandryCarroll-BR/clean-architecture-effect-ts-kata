import { Context, Layer, Ref } from "effect";

export type GetRecipesViewModelData = {
  createdRecipe?: {
    id: string;
    name: string;
  }[];
};

export class GetRecipesViewModel extends Context.Tag("GetRecipesViewModel")<
  GetRecipesViewModel,
  Ref.Ref<GetRecipesViewModelData>
>() {}

export const GetRecipesViewModelState = Layer.effect(
  GetRecipesViewModel,
  Ref.make({} satisfies GetRecipesViewModelData),
);

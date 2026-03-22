import { Effect, Layer, Ref } from "effect";
import { CreateRecipeOutputBoundary } from "@recipe-management/application/create-recipe/create-recipe-output-boundary";
import {
  CreateRecipeViewModel,
  CreateRecipeViewModelData,
} from "./create-recipe-view-model";

export const CreateRecipePresenter = Layer.effect(
  CreateRecipeOutputBoundary,
  Effect.gen(function* () {
    const viewModel = yield* CreateRecipeViewModel;

    return {
      present: (outputData) =>
        Ref.update(viewModel, () => {
          return {
            createdRecipe: outputData.data,
          } satisfies CreateRecipeViewModelData;
        }),
    };
  }),
);

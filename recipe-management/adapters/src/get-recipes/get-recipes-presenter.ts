import { Effect, Layer, Ref } from "effect";
import { GetRecipesOutputBoundary } from "@recipe-management/application/get-recipes/get-recipes-output-boundary";

import {
  GetRecipesViewModel,
  GetRecipesViewModelData,
} from "./get-recipes-view-model";

export const GetRecipesPresenter = Layer.effect(
  GetRecipesOutputBoundary,
  Effect.gen(function* () {
    const viewModel = yield* GetRecipesViewModel;

    return {
      present: (outputData) =>
        Ref.update(viewModel, () => {
          console.log("GetRecipesPresenter received outputData:", outputData);
          return {
            createdRecipe: outputData.data,
          } satisfies GetRecipesViewModelData;
        }),
    };
  }),
);

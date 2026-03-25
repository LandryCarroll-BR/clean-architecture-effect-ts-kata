import { Effect, Layer, Ref } from "effect";
import { CreateRecipeOutputBoundary } from "@recipe-management/application/create-recipe/create-recipe-output-boundary";

import {
  CreateRecipeHttpViewModel,
  CreateRecipeHttpViewModelData,
} from "./create-recipe-view-model";

export const CreateRecipeHttpPresenter = Layer.effect(
  CreateRecipeOutputBoundary,
  Effect.gen(function* () {
    const viewModel = yield* CreateRecipeHttpViewModel;

    return {
      present: (outputData) =>
        Ref.update(viewModel, () => {
          return {
            status: "success",
            httpStatus: 201,
            data: { createdRecipe: outputData.data },
          } satisfies CreateRecipeHttpViewModelData;
        }),
      presentError: (outputData) =>
        Ref.update(viewModel, () => {
          return {
            status: "error",
            httpStatus: outputData.error.code === "BAD_REQUEST" ? 400 : 500,
            data: { error: outputData.error },
          } satisfies CreateRecipeHttpViewModelData;
        }),
    };
  }),
);

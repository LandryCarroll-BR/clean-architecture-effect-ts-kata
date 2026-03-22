import { Effect, Layer, Ref } from "effect";
import { CreateRecipeController } from "@recipe-management/adapters/create-recipe/create-recipe-controller";
import {
  CreateRecipeInput,
  CreateRecipeInputBoundary,
} from "@recipe-management/application/create-recipe/create-recipe-input-boundary";
import { CreateRecipeInteractor } from "@recipe-management/application/create-recipe/create-recipe-interactor";
import { CreateRecipePresenter } from "@recipe-management/adapters/create-recipe/create-recipe-presenter";

import {
  CreateRecipeViewModel,
  CreateRecipeViewModelState,
} from "@recipe-management/adapters/create-recipe/create-recipe-view-model";

export const createRecipe = (input: CreateRecipeInput) =>
  Effect.gen(function* () {
    yield* CreateRecipeController.handle(input);
    const viewModel = yield* CreateRecipeViewModel;
    return yield* Ref.get(viewModel);
  }).pipe(
    Effect.provide(CreateRecipeLayer),
    Effect.provide(CreateRecipeViewModelState),
  );

export const CreateRecipeLayer = Layer.mergeAll(
  CreateRecipePresenter,
  CreateRecipeInteractor,
);

import { Effect, Layer, Ref } from "effect";
import { GetRecipesController } from "@recipe-management/adapters/get-recipes/get-recipes-controller";
import { GetRecipesInput } from "@recipe-management/application/get-recipes/get-recipes-input-boundary";
import { GetRecipesInteractor } from "@recipe-management/application/get-recipes/get-recipes-interactor";
import { GetRecipesPresenter } from "@recipe-management/adapters/get-recipes/get-recipes-presenter";

import {
  GetRecipesViewModel,
  GetRecipesViewModelState,
} from "@recipe-management/adapters/get-recipes/get-recipes-view-model";

export const getRecipesFactory = () => (input: GetRecipesInput) =>
  Effect.gen(function* () {
    yield* GetRecipesController.handle(input);
    const viewModel = yield* GetRecipesViewModel;
    return yield* Ref.get(viewModel);
  }).pipe(Effect.provide(GetRecipesLayer));

export const GetRecipesLayer = GetRecipesInteractor.pipe(
  Layer.provide(GetRecipesPresenter),
  Layer.provideMerge(GetRecipesViewModelState),
);

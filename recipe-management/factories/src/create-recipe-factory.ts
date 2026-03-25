import { Effect, Layer, Ref } from "effect";
import { CreateRecipeInteractor } from "@recipe-management/application/create-recipe/create-recipe-interactor";
import { CreateRecipeHttpController } from "@recipe-management/adapters/create-recipe/http/create-recipe-controller";
import { CreateRecipeHttpPresenter } from "@recipe-management/adapters/create-recipe/http/create-recipe-presenter";

import {
  CreateRecipeHttpViewModel,
  CreateRecipeHttpViewModelState,
} from "@recipe-management/adapters/create-recipe/http/create-recipe-view-model";

export const createRecipeFactory = () => (request: Request) =>
  Effect.gen(function* () {
    yield* CreateRecipeHttpController.handle(request);
    const viewModel = yield* CreateRecipeHttpViewModel;
    return yield* Ref.get(viewModel);
  }).pipe(Effect.provide(CreateRecipeLayer));

export const CreateRecipeLayer = CreateRecipeInteractor.pipe(
  Layer.provide(CreateRecipeHttpPresenter),
  Layer.provideMerge(CreateRecipeHttpViewModelState),
);

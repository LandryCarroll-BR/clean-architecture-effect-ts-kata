import { Effect } from "effect";

import {
  CreateRecipeInput,
  CreateRecipeInputBoundary,
} from "@recipe-management/application/create-recipe/create-recipe-input-boundary";

export const CreateRecipeController = {
  handle: (input: CreateRecipeInput) =>
    Effect.gen(function* () {
      const interactor = yield* CreateRecipeInputBoundary;

      yield* interactor.execute(input);
    }),
};

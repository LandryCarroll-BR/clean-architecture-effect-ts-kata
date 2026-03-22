import { Effect } from "effect";

import {
  GetRecipesInput,
  GetRecipesInputBoundary,
} from "@recipe-management/application/get-recipes/get-recipes-input-boundary";

export const GetRecipesController = {
  handle: (input: GetRecipesInput) =>
    Effect.gen(function* () {
      const interactor = yield* GetRecipesInputBoundary;

      yield* interactor.execute(input);
    }),
};

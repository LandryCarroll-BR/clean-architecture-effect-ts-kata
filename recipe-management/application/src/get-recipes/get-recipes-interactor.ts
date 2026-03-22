import { Effect, Layer } from "effect";

import { GetRecipesInputBoundary } from "./get-recipes-input-boundary";
import { RecipeGateway } from "../data-access/recipe-gateway";
import { GetRecipesOutputBoundary } from "./get-recipes-output-boundary";

export const GetRecipesInteractor = Layer.succeed(GetRecipesInputBoundary, {
  execute: () =>
    Effect.gen(function* () {
      const recipeGateway = yield* RecipeGateway;

      const recipes = yield* recipeGateway.getRecipes();

      const outputBoundary = yield* GetRecipesOutputBoundary;

      yield* outputBoundary.present({
        data: recipes,
      });
    }),
});

import { Effect, Layer, Schema } from "effect";
import { Recipe } from "@recipe-management/domain/recipe";
import { UUID } from "effect/Schema";

import { CreateRecipeInputBoundary } from "./create-recipe-input-boundary";
import { RecipeGateway } from "../data-access/recipe-gateway";
import { CreateRecipeOutputBoundary } from "./create-recipe-output-boundary";
import { CreateRecipeError } from "./create-recipe-error";

export const CreateRecipeInteractor = Layer.succeed(CreateRecipeInputBoundary, {
  execute: (inputData) =>
    Effect.gen(function* () {
      const recipe = yield* Schema.decodeUnknown(Recipe)({
        id: UUID.make(crypto.randomUUID()),
        name: inputData.name,
      }).pipe(Effect.mapError(CreateRecipeError.fromParseError));

      const recipeGateway = yield* RecipeGateway;

      yield* recipeGateway
        .saveRecipe(recipe)
        .pipe(Effect.mapError(CreateRecipeError.fromGatewayError));

      const outputBoundary = yield* CreateRecipeOutputBoundary;

      yield* outputBoundary.present({
        data: {
          id: recipe.id,
          name: recipe.name,
        },
      });
    }).pipe(
      Effect.catchAll((error) =>
        Effect.fail(CreateRecipeError.normalize(error)),
      ),
    ),
});

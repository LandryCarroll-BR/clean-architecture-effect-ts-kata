import { Effect, Layer } from "effect";
import { GetRecipesInputBoundary } from "./get-recipes-input-boundary";
import { RecipeGateway } from "../data-access/recipe-gateway";
import { GetRecipesOutputBoundary } from "./get-recipes-output-boundary";

export const GetRecipesInteractor = Layer.effect(
  GetRecipesInputBoundary,
  Effect.gen(function* () {
    const recipeGateway = yield* RecipeGateway;
    const outputBoundary = yield* GetRecipesOutputBoundary;

    return {
      execute: () =>
        Effect.gen(function* () {
          const recipes = yield* recipeGateway.getRecipes();

          yield* outputBoundary.present({
            isSuccess: true,
            data: recipes.map((recipe) => ({
              id: recipe.id,
              name: recipe.name,
            })),
          });
        }).pipe(
          Effect.catchTags({
            ApplicationError: (error) =>
              outputBoundary.presentError({
                isSuccess: false,
                error,
              }),
          }),
        ),
    };
  }),
);

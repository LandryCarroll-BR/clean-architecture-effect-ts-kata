import { Effect, Layer, Ref } from "effect";
import { RecipeGateway } from "@recipe-management/application/data-access/recipe-gateway";
import { Recipe } from "@recipe-management/domain/recipe";

export const InMemoryRecipeGateway = Layer.effect(
  RecipeGateway,
  Effect.gen(function* () {
    const store = yield* Ref.make(new Map<string, Recipe>());

    return {
      saveRecipe: (recipe: Recipe) =>
        Effect.gen(function* () {
          yield* Ref.update(store, (current) => {
            const next = new Map(current);
            next.set(recipe.id, recipe);
            return next;
          });
          return recipe;
        }),

      getRecipes: () =>
        Effect.gen(function* () {
          const current = yield* Ref.get(store);
          return Array.from(current.values());
        }),
    };
  }),
);

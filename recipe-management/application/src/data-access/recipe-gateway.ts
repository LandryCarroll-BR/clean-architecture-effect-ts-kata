import { Recipe } from "@recipe-management/domain/recipe";
import { Context, Data, Effect } from "effect";

export class RecipeGateway extends Context.Tag("RecipeGateway")<
  RecipeGateway,
  {
    saveRecipe(recipe: Recipe): Effect.Effect<Recipe, RecipeGatewayError>;
    getRecipes(): Effect.Effect<Recipe[]>;
  }
>() {}

class RecipeGatewayError extends Data.TaggedError("RecipeGatewayError")<{
  message: string;
  cause: unknown;
}> {}

import { Recipe } from "@domain/entities/recipe";
import { Context, Effect } from "effect";
import { ApplicationError } from "../errors/application-error";

export class RecipeGateway extends Context.Tag("RecipeGateway")<
  RecipeGateway,
  {
    saveRecipe(recipe: Recipe): Effect.Effect<Recipe, ApplicationError>;
    getRecipes(): Effect.Effect<Recipe[], ApplicationError>;
  }
>() {}

import { Context, Effect } from "effect";
import { GetRecipesOutputBoundary } from "./get-recipes-output-boundary";
import { RecipeGateway } from "../data-access/recipe-gateway";

export type GetRecipesInput = {};

export class GetRecipesInputBoundary extends Context.Tag(
  "GetRecipesInputBoundary",
)<
  GetRecipesInputBoundary,
  {
    readonly execute: (
      input: GetRecipesInput,
    ) => Effect.Effect<void, never, GetRecipesOutputBoundary | RecipeGateway>;
  }
>() {}

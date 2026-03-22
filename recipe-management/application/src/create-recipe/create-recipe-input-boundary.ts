import { Context, Effect } from "effect";
import { CreateRecipeError } from "./create-recipe-error";
import { RecipeGateway } from "../data-access/recipe-gateway";
import { CreateRecipeOutputBoundary } from "./create-recipe-output-boundary";

export type CreateRecipeInput = {
  name: string;
};

export class CreateRecipeInputBoundary extends Context.Tag(
  "CreateRecipeInputBoundary",
)<
  CreateRecipeInputBoundary,
  {
    readonly execute: (
      input: CreateRecipeInput,
    ) => Effect.Effect<
      void,
      CreateRecipeError,
      RecipeGateway | CreateRecipeOutputBoundary
    >;
  }
>() {}

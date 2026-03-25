import { Context, Effect } from "effect";

export type GetRecipesInput = {};

export class GetRecipesInputBoundary extends Context.Tag(
  "GetRecipesInputBoundary",
)<
  GetRecipesInputBoundary,
  {
    readonly execute: (input: GetRecipesInput) => Effect.Effect<void>;
  }
>() {}

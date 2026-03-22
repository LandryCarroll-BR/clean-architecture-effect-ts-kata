import { Context, Effect } from "effect";

export type CreateRecipeOutputData = {
  data: {
    id: string;
    name: string;
  };
};

export class CreateRecipeOutputBoundary extends Context.Tag(
  "CreateRecipeOutputBoundary",
)<
  CreateRecipeOutputBoundary,
  {
    present(outputData: CreateRecipeOutputData): Effect.Effect<void, never>;
  }
>() {}

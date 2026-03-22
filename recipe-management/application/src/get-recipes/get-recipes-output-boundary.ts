import { Context, Effect } from "effect";

export type GetRecipesOutputData = {
  data: {
    id: string;
    name: string;
  }[];
};

export class GetRecipesOutputBoundary extends Context.Tag(
  "GetRecipesOutputBoundary",
)<
  GetRecipesOutputBoundary,
  {
    present(outputData: GetRecipesOutputData): Effect.Effect<void>;
  }
>() {}

import { Context, Effect } from "effect";
import { ApplicationErrorParams } from "../errors/application-error";

export type CreateRecipeOutputData = {
  isSuccess: true;
  data: {
    id: string;
    name: string;
  };
};

export type CreateRecipeOutputError = {
  isSuccess: false;
  error: ApplicationErrorParams;
};

export class CreateRecipeOutputBoundary extends Context.Tag(
  "CreateRecipeOutputBoundary",
)<
  CreateRecipeOutputBoundary,
  {
    present(outputData: CreateRecipeOutputData): Effect.Effect<void>;
    presentError(
      outputData: CreateRecipeOutputError,
    ): Effect.Effect<void, never>;
  }
>() {}

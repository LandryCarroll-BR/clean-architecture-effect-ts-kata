import { Context, Effect } from "effect";
import { ApplicationErrorParams } from "../errors/application-error";

export type GetRecipesOutputData = {
  isSuccess: true;
  data: {
    id: string;
    name: string;
  }[];
};

export type GetRecipesOutputError = {
  isSuccess: false;
  error: ApplicationErrorParams;
};

export class GetRecipesOutputBoundary extends Context.Tag(
  "GetRecipesOutputBoundary",
)<
  GetRecipesOutputBoundary,
  {
    present(outputData: GetRecipesOutputData): Effect.Effect<void>;
    presentError(outputData: GetRecipesOutputError): Effect.Effect<void, never>;
  }
>() {}

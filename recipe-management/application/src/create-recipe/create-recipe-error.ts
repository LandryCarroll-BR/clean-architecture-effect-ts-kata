import { Data } from "effect";

export type CreateRecipeErrorReason =
  | "ParseError"
  | "GatewayError"
  | "UnknownError";

export class CreateRecipeError extends Data.TaggedError("CreateRecipeError")<{
  readonly reason: CreateRecipeErrorReason;
  readonly message: string;
  readonly cause: unknown;
}> {
  static fromParseError(cause: unknown) {
    return new CreateRecipeError({
      reason: "ParseError",
      message: "Failed to parse create recipe input.",
      cause,
    });
  }

  static fromGatewayError(cause: unknown) {
    return new CreateRecipeError({
      reason: "GatewayError",
      message: "Failed to persist recipe.",
      cause,
    });
  }

  static fromUnknown(cause: unknown) {
    return new CreateRecipeError({
      reason: "UnknownError",
      message: "An unknown error occurred while creating the recipe.",
      cause,
    });
  }

  static normalize(error: unknown): CreateRecipeError {
    if (error instanceof CreateRecipeError) {
      return error;
    }
    return CreateRecipeError.fromUnknown(error);
  }
}

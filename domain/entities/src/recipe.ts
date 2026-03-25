import { Schema } from "effect";

export class Recipe extends Schema.Class<Recipe>("Recipe")({
  id: Schema.UUID,
  name: Schema.NonEmptyString.annotations({
    message: (issue) => "Name cannot be empty" + `(received: ${issue.actual})`,
  }),
}) {}

import { Data } from "effect";

export class RecipeNotFoundError extends Data.TaggedError(
  "RecipeNotFoundError",
)<{
  readonly message: string;
  readonly cause: unknown;
}> {}

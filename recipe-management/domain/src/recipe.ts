import { Schema } from "effect";

export class Recipe extends Schema.Class<Recipe>("Recipe")({
  id: Schema.UUID,
  name: Schema.NonEmptyString,
}) {}

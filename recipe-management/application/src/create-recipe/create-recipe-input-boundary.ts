import { Context, Effect, Schema as S } from "effect";

export const CreateRecipeInputSchema = S.Struct({
  name: S.String,
});

export type CreateRecipeInput = S.Schema.Type<typeof CreateRecipeInputSchema>;

export class CreateRecipeInputBoundary extends Context.Tag(
  "CreateRecipeInputBoundary",
)<
  CreateRecipeInputBoundary,
  {
    readonly execute: (input: CreateRecipeInput) => Effect.Effect<void>;
  }
>() {}

import { Effect, Layer, Schema } from "effect";
import { CreateRecipeOutputBoundary } from "./create-recipe-output-boundary";
import { Recipe } from "@domain/entities/recipe";
import { RecipeGateway } from "../data-access/recipe-gateway";
import { ApplicationErrorCode } from "../errors/application-error";

import {
  CreateRecipeInputBoundary,
  CreateRecipeInputSchema,
} from "./create-recipe-input-boundary";

const parseInput = Schema.decodeUnknown(CreateRecipeInputSchema);
const parseRecipe = Schema.decodeUnknown(Recipe);

export const CreateRecipeInteractor = Layer.effect(
  CreateRecipeInputBoundary,
  Effect.gen(function* () {
    const recipeGateway = yield* RecipeGateway;
    const outputBoundary = yield* CreateRecipeOutputBoundary;

    return {
      execute: (input: unknown) =>
        Effect.gen(function* () {
          const parsedInput = yield* parseInput(input);

          const recipe = yield* parseRecipe({
            id: Schema.UUID.make(crypto.randomUUID()),
            name: parsedInput.name,
          });

          yield* recipeGateway.saveRecipe(recipe);

          yield* outputBoundary.present({
            isSuccess: true,
            data: {
              id: recipe.id,
              name: recipe.name,
            },
          });
        }).pipe(
          Effect.catchTags({
            ParseError: (error) =>
              outputBoundary.presentError({
                isSuccess: false,
                error: {
                  code: ApplicationErrorCode.BAD_REQUEST,
                  message: "Invalid input data",
                  cause: error,
                },
              }),

            ApplicationError: (error) =>
              outputBoundary.presentError({
                isSuccess: false,
                error,
              }),
          }),
        ),
    };
  }),
);

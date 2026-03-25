import { Data, Effect } from "effect";

import { CreateRecipeInputBoundary } from "@recipe-management/application/create-recipe/create-recipe-input-boundary";

export const CreateRecipeHttpController = {
  handle: (request: Request) =>
    Effect.gen(function* () {
      const interactor = yield* CreateRecipeInputBoundary;
      const requestBody = yield* Effect.tryPromise(() => request.json()).pipe(
        Effect.mapError(
          () =>
            new MalformedJsonError({
              code: "MALFORMED_JSON",
              message: "Malformed JSON in request body.",
            }),
        ),
      );
      yield* interactor.execute(requestBody);
    }),
};

export class MalformedJsonError extends Data.TaggedError("MalformedJsonError")<{
  readonly code: string;
  readonly message: string;
}> {}

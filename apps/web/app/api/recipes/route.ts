import { getRecipesFactory } from "@recipe-management/factories/get-recipes-facory";
import { createRecipeFactory } from "@recipe-management/factories/create-recipe-factory";
import { appRuntime } from "../../../config/runtime";
import { Effect } from "effect";

export const POST = async (request: Request) => {
  try {
    const createRecipe = createRecipeFactory();

    const response = await createRecipe(request).pipe(
      Effect.catchTags({
        MalformedJsonError: (error) =>
          Effect.succeed({
            status: "error" as const,
            httpStatus: 400 as const,
            data: {
              error,
            },
          }),
      }),
      appRuntime.runPromise,
    );

    if (response.status === "idle") {
      return Response.json(
        {
          status: "error",
          httpStatus: 500,
          data: {
            error: {
              code: "INVARIANT_VIOLATION",
              message:
                "The create recipe operation did not return a valid response.",
            },
          },
        },
        { status: 500 },
      );
    }

    return Response.json(response, {
      status: response.httpStatus,
    });
  } catch (error) {
    return Response.json(
      {
        status: "error",
        httpStatus: 500,
        data: {
          error: {
            code: "INTERNAL_SERVER_ERROR",
            message:
              error instanceof Error
                ? error.message
                : "An unexpected error occurred while creating the recipe.",
          },
        },
      },
      { status: 500 },
    );
  }
};

export const GET = async () => {
  const getRecipes = getRecipesFactory();
  const response = await getRecipes({}).pipe(appRuntime.runPromise);
  return new Response(JSON.stringify(response), {
    headers: { "Content-Type": "application/json" },
  });
};

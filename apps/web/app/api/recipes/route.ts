import { createRecipe } from "@recipe-management/factories/create-recipe-factory";
import { appRuntime } from "../../../config/runtime";
import { getRecipes } from "@recipe-management/factories/get-recipes-facory";

export const POST = async (request: Request) => {
  const { name } = await request.json();
  const response = await createRecipe({ name }).pipe(appRuntime.runPromise);
  return new Response(JSON.stringify(response), {
    headers: { "Content-Type": "application/json" },
  });
};

export const GET = async () => {
  const response = await getRecipes({}).pipe(appRuntime.runPromise);
  return new Response(JSON.stringify(response), {
    headers: { "Content-Type": "application/json" },
  });
};

import { Context, Layer, Ref } from "effect";

export type CreateRecipeHttpViewModelData =
  | {
      status: "success";
      httpStatus: 201;
      data: {
        createdRecipe: {
          id: string;
          name: string;
        };
        error?: never;
      };
    }
  | {
      status: "error";
      httpStatus: 400 | 500;
      data: {
        error: {
          code: string;
          message: string;
          info?: Record<string, unknown>;
        };
        createdRecipe?: never;
      };
    }
  | {
      status: "idle";
      httpStatus: 500;
      data: {};
    };

export class CreateRecipeHttpViewModel extends Context.Tag(
  "CreateRecipeHttpViewModel",
)<CreateRecipeHttpViewModel, Ref.Ref<CreateRecipeHttpViewModelData>>() {}

export const CreateRecipeHttpViewModelState = Layer.effect(
  CreateRecipeHttpViewModel,
  Ref.make({
    status: "idle",
    httpStatus: 500,
    data: {},
  } as CreateRecipeHttpViewModelData),
);

import { InMemoryRecipeGateway } from "@recipe-management/infrastructure/repositories/in-memory-recipe-repository";
import { ManagedRuntime } from "effect";

export const appRuntime = ManagedRuntime.make(InMemoryRecipeGateway);

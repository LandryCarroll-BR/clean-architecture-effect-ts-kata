import { Data } from "effect";

export const InfrastructureErrorCode = {
  BAD_REQUEST: "BAD_REQUEST",
  NOT_FOUND: "NOT_FOUND",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
} as const;

export type InfrastructureErrorCode =
  (typeof InfrastructureErrorCode)[keyof typeof InfrastructureErrorCode];

export interface InfrastructureErrorParams {
  readonly info?: { [key: string]: unknown };
  readonly code: InfrastructureErrorCode;
  readonly message: string;
  readonly cause: unknown;
}

export class InfrastructureError extends Data.TaggedError(
  "InfrastructureError",
)<InfrastructureErrorParams> {}

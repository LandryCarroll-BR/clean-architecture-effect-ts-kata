import { Data } from "effect";

export const ApplicationErrorCode = {
  BAD_REQUEST: "BAD_REQUEST",
  NOT_FOUND: "NOT_FOUND",
  INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR",
  BAD_GATEWAY: "BAD_GATEWAY",
} as const;

export type ApplicationErrorCode =
  (typeof ApplicationErrorCode)[keyof typeof ApplicationErrorCode];

export interface ApplicationErrorParams {
  readonly info?: { [key: string]: unknown };
  readonly code: ApplicationErrorCode;
  readonly message: string;
  readonly cause: unknown;
}

export class ApplicationError extends Data.TaggedError(
  "ApplicationError",
)<ApplicationErrorParams> {}

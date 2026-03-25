import { Context, Data, Schema } from "effect";

export type UserId = string;

export class User extends Schema.Class<User>("User")({
  id: Schema.UUID,
  name: Schema.NonEmptyString,
}) {}

export class CurrentUser extends Context.Tag("Domain/User/CurrentUser")<
  CurrentUser,
  User
>() {}

export class Unauthorized extends Data.TaggedError("Unauthorized")<{
  readonly actorId: UserId;
  readonly entity: string;
  readonly action: string;
}> {}

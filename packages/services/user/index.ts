import { createHmac, randomBytes } from "node:crypto";
import * as JWT from "jsonwebtoken";
import { db, eq } from "@repo/database";
import { usersTable } from "@repo/database/models/user";
import { env } from "../env";
// import { googleOAuth2Client } from "../clients/google-oauth";
// import { GetAuthenticationMethodOutputSchema } from "./model";
import {
  type CreateUserWithEmailAndPasswordInputType,
  createUserWithEmailAndPasswordInput,
  generateUserTokenPayload,
  GenerateUserTokenPayloadType,
  signInUserWithEmailAndPasswordInput,
  SignInUserWithEmailAndPasswordInputType,
} from "./model";

// class UserService {
//   public async getAuthenticationMethods(): Promise<
//     ReadonlyArray<GetAuthenticationMethodOutputSchema>
//   > {
// const supportedAuthenticationProviders: GetAuthenticationMethodOutputSchema[] = [];

// const isGoogleConfigured = !!(env.GOOGLE_OAUTH_CLIENT_ID && env.GOOGLE_OAUTH_CLIENT_SECRET);

// if (isGoogleConfigured) {
//   const url = googleOAuth2Client.generateAuthUrl();
//   supportedAuthenticationProviders.push({
//     provider: "GOOGLE_OAUTH",
//     displayName: "Google",
//     displayText: "Signin with Google",
//     authUrl: url,
//   });
// }

// return supportedAuthenticationProviders;
// }
// }

class UserService {
  private async getUserByEmail(email: string) {
    const result = await db.select().from(usersTable).where(eq(usersTable.email, email));

    if (!result || result.length === 0) return null;

    return result[0];
  }

  // TODO: a utility funciton - will update later
  private async generateHash(salt: string, password: string) {
    return createHmac("sha256", salt).update(password).digest("hex");
  }

  private async verifyUserToken(token: string): Promise<GenerateUserTokenPayloadType> {
    try {
      const verificationResult = JWT.verify(token, env.JWT_SECRET) as GenerateUserTokenPayloadType;
      return verificationResult;
    } catch (error) {
      throw new Error("Invalid token");
    }
  }

  public async getUserInfoById(id: string) {
    const user = await db
      .select({
        id: usersTable.id,
        email: usersTable.email,
        firstName: usersTable.firstName,
        lastName: usersTable?.lastName,
        profileImageUrl: usersTable.profileImageUrl,
      })
      .from(usersTable)
      .where(eq(usersTable.id, id));

    if (!user || user.length === 0) throw new Error(`user with ID ${id} does not exists`);

    return user[0];
  }

  public async generateUserToken(payload: GenerateUserTokenPayloadType) {
    const { id } = await generateUserTokenPayload.parseAsync(payload);

    const token = JWT.sign({ id }, env.JWT_SECRET);
    return {
      token,
    };
  }

  public async createUserWithEmailAndPassword(payload: CreateUserWithEmailAndPasswordInputType) {
    const { firstName, lastName, password, email } =
      await createUserWithEmailAndPasswordInput.parseAsync(payload);

    // check if user already exists or not
    const existingUserWithEmail = await this.getUserByEmail(email);
    if (existingUserWithEmail) throw new Error(`user with email ${email} already exists`);

    const salt = randomBytes(16).toString("hex");
    // const hash = createHmac("sha256", salt).update(password).digest("hex");
    const hash = await this.generateHash(salt, password);

    const userInsertResult = await db
      .insert(usersTable)
      .values({ email, firstName, lastName, password: hash, salt })
      .returning();

    if (!userInsertResult || userInsertResult.length === 0 || !userInsertResult[0]?.id)
      throw new Error(`something went wrong while creating a user`);

    const userId = userInsertResult[0].id;

    const { token } = await this.generateUserToken({ id: userId });

    return {
      id: userId,
      token,
    };
  }

  public async signInUserWithEmailAndPassword(payload: SignInUserWithEmailAndPasswordInputType) {
    const { email, password } = await signInUserWithEmailAndPasswordInput.parseAsync(payload);

    const existingUser = await this.getUserByEmail(email);

    // if (!existingUser) throw new Error("invalid email or password");
    if (!existingUser) throw new Error(`User with email ${email} does not exists`);
    if (!existingUser.password || !existingUser.salt)
      throw new Error("Invalid authentication method");

    const hash = await this.generateHash(existingUser.salt, password);

    if (hash !== existingUser.password) throw new Error("Invalid email address or password");

    const { token } = await this.generateUserToken({ id: existingUser.id });

    return {
      id: existingUser.id,
      token,
    };
  }

  public async verifyAndDecodeUserToken(token: string): Promise<{
    id: string;
  }> {
    const { id } = await this.verifyUserToken(token);
    return { id };
  }
}

export default UserService;

// import { z, zodUndefinedModel } from "../../schema";
// import { userService } from "../../services";
// import { getAuthenticationMethodOutputSchema } from "@repo/services/user/model";
import {
  createUserWithEmailAndPasswordInput,
  signInUserWithEmailAndPasswordInput,
} from "@repo/services/user/model";
import { authenticatedProcedure, publicProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";
import {
  createUserWithEmailAndPasswordInputModel,
  createUserWithEmailAndPasswordOutputModel,
  getLoggedInUserInfoInputModel,
  getLoggedInUserInfoOutputModel,
  signInUserWithEmailAndPasswordInputModel,
  signInUserWithEmailAndPasswordOutputModel,
} from "./model";
import { userService } from "../../services/index.js";
import { Router } from "@trpc/server/dist/unstable-core-do-not-import.d-Dh9CT5RO.cjs";
import { TRPCError } from "@trpc/server";
import { getAuthenticationCookie, setAuthenticationCookie } from "../../utils/cookie";

const TAGS = ["Authentication"];
const getPath = generatePath("/authentication");

// export const authRouter = router({
//   getSupportedAuthenticationProviders: publicProcedure
//     .meta({ openapi: { method: "GET", path: getPath("/supported-providers"), tags: TAGS } })
//     .input(zodUndefinedModel)
//     .output(z.readonly(z.array(getAuthenticationMethodOutputSchema)))
//     .query(async () => {
//       const supportedMethods = await userService.getAuthenticationMethods();
//       return supportedMethods;
//     }),
// });

export const authRouter = router({
  createUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: getPath("/createUserWithEmailAndPassword"),
        tags: TAGS,
      },
    })
    .input(createUserWithEmailAndPasswordInputModel)
    .output(createUserWithEmailAndPasswordOutputModel)
    .mutation(async ({ input, ctx }) => {
      const { firstName, lastName, email, password } = input;

      const { id, token } = await userService.createUserWithEmailAndPassword({
        firstName,
        lastName,
        email,
        password,
      });

      setAuthenticationCookie(ctx, token);

      return { id };
    }),

  signInUserWithEmailAndPassword: publicProcedure
    .meta({
      openapi: {
        method: "POST",
        path: getPath("/signInUserWithEmailAndPassword"),
        tags: TAGS,
      },
    })
    .input(signInUserWithEmailAndPasswordInputModel)
    .output(signInUserWithEmailAndPasswordOutputModel)
    .mutation(async ({ input, ctx }) => {
      const { email, password } = input;

      const { id, token } = await userService.signInUserWithEmailAndPassword({
        email,
        password,
      });

      setAuthenticationCookie(ctx, token);

      return { id };
    }),

  getLoggedInUserInfo: authenticatedProcedure
    .meta({
      openapi: {
        method: "GET",
        path: getPath("/getLoggedInUserInfo"),
        tags: TAGS,
        protect: true,
      },
    })
    .input(getLoggedInUserInfoInputModel)
    .output(getLoggedInUserInfoOutputModel)
    .query(async ({ ctx }) => {
      const userInfo = await userService.getUserInfoById(ctx.user.id);

      if (!userInfo) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Logged-in user record not found in the database.",
        });
      }

      const { id, email, firstName, lastName, profileImageUrl } = userInfo;

      return { id, email, firstName, lastName, profileImageUrl };
    }),
});

import { z } from "zod";

export const createUserWithEmailAndPasswordInputModel = z.object({
  firstName: z.string().describe("first name of the user"),
  lastName: z.string().describe("last name of the user").nullable().optional(),
  email: z.email().describe("email of the user"),
  password: z.string().describe("password of the user"),
});

export const createUserWithEmailAndPasswordOutputModel = z.object({
  id: z.string().describe("id of the user created"),
});

export const signInUserWithEmailAndPasswordInputModel = z.object({
  email: z.email().describe("email of the user"),
  password: z.string().describe("password of the user"),
});

export const signInUserWithEmailAndPasswordOutputModel = z.object({
  id: z.string().describe("id of the user created"),
});

export const getLoggedInUserInfoInputModel = z.undefined();

export const getLoggedInUserInfoOutputModel = z.object({
  id: z.string().describe("id of the user created"),
  email: z.email().describe("email of the user"),
  firstName: z.string().describe("first name of the user"),
  lastName: z.string().describe("last name of the user").optional().nullable(),
  profileImageUrl: z.string().describe("profile image of the user").optional().nullable(),
});

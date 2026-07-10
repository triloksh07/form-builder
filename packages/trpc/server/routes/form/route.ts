import { TRPCError } from "@trpc/server";

import { authenticatedProcedure, router } from "../../trpc";
import { generatePath } from "../../utils/path-generator";

import { formService } from "../../services";

import {
  createFormInputModel,
  createFormClientInputModel,
  createFormOutputModel,
  listFormsByUserIdInputModel,
  listFormsByUserIdOutputModel,
  // listFormsServiceInput,
  // ListFormsServiceInputType,
} from "./model";

import {
  // createFormClientInputModel,
  // createFormOutputModel,
  getMyDashboardFormsInputModel,
  getMyDashboardFormsOutputModel,
} from "./model";

const TAGS = ["Form"];
const getPath = generatePath("/form");

export const formRouter = router({
  createForm: authenticatedProcedure
    .meta({
      openapi: {
        method: "POST",
        path: getPath("/createForm"),
        tags: TAGS,
        protect: true,
      },
    })
    .input(createFormClientInputModel)
    .output(createFormOutputModel)
    .mutation(async ({ input, ctx }) => {
      const { title, description, visibility, status } = input;

      const { id } = await formService.createForm({
        creatorId: ctx.user.id,
        title,
        description,
        visibility,
        status,
      });

      return { id };
    }),

  getMyForms: authenticatedProcedure
    .meta({
      openapi: {
        method: "GET",
        path: getPath("/getMyForms"),
        tags: TAGS,
      },
    })
    .input(getMyDashboardFormsInputModel)
    .output(getMyDashboardFormsOutputModel)
    .query(async ({ ctx }) => {
      const forms = await formService.listFormsByUserId({
        creatorId: ctx.user.id,
      });

      return forms;
    }),
});

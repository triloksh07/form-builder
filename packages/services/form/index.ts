// packages/services/form/index.ts

import { db, eq } from "@repo/database";
import { formsTable } from "@repo/database/models/form";

// import {
//   createFormInput,
//   CreateFormInputType,
//   listFormsByUserIdInput,
//   ListFormsByUserIdInputType,
// } from "./model";

import {
  createFormClientInput,
  CreateFormClientInputType,
  listFormsServiceInput,
  ListFormsServiceInputType,
  createFormServiceInput,
  CreateFormServiceInputType
} from "./model";

class FormService {
  public async createForm(payload: CreateFormServiceInputType) {
    const { creatorId, title, description, visibility, status } =
      await createFormServiceInput.parseAsync(payload);

    const defaultSchemaJson = {
      version: 1,
      settings: {
        showProgressBar: true,
        requireEmail: false,
        submissionMessage: "Thank you for your response!",
      },
      fields: [],
    };

    const formInsertResult = await db
      .insert(formsTable)
      .values({
        creatorId,
        title,
        description,
        visibility,
        status,
        schemaJson: defaultSchemaJson,
      })
      .returning();

    if (!formInsertResult || formInsertResult.length === 0 || !formInsertResult[0]?.id) {
      throw new Error("something went wrong while creating form");
    }

    const createdForm = formInsertResult[0];

    return {
      id: createdForm.id,
    };
  }

  public async listFormsByUserId(payload: ListFormsServiceInputType) {
    const { creatorId } = await listFormsServiceInput.parseAsync(payload);

    const forms = await db
      .select({
        id: formsTable.id,
        // creatorId: formsTable.creatorId,
        title: formsTable.title,
        description: formsTable.description,
        visibility: formsTable.visibility,
        status: formsTable.status,
        createdAt: formsTable.createdAt,
        updatedAt: formsTable.updatedAt,
      })
      .from(formsTable)
      .where(eq(formsTable.creatorId, creatorId));

    return forms;
  }
}

export default FormService;

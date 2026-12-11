import { Request, Response } from "express";
import * as chatService from "../service/chat.service.js";
import { validate } from "../../../shared/utils/validate.js";
import { askSchema } from "../schemas/chat.schema.js";
import { sendData } from "../../../shared/utils/respond.js";
import { currentUserId } from "../../../shared/utils/currentUser.js";

const ask = async (req: Request, res: Response) => {
  const { query, conversationId } = validate(askSchema, req.body);
  const result = await chatService.ask(currentUserId(req), query, conversationId);
  return sendData(res, result);
};

export { ask };

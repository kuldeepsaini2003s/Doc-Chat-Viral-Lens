import { Request, Response } from "express";
import * as conversations from "../service/conversation.service.js";
import { attachDocument } from "../service/chat.service.js";
import { sendData, sendMessage } from "../../../shared/utils/respond.js";
import { validate } from "../../../shared/utils/validate.js";
import { uploadSchema } from "../schemas/chat.schema.js";
import { currentUserId } from "../../../shared/utils/currentUser.js";

const list = async (req: Request, res: Response) => {
  const conversationList = await conversations.listConversations(currentUserId(req));
  return sendData(res, { conversations: conversationList });
};

const get = async (req: Request, res: Response) => {
  const conversation = await conversations.getConversation(currentUserId(req), req.params.id);
  return sendData(res, { conversation });
};

const remove = async (req: Request, res: Response) => {
  await conversations.deleteConversation(currentUserId(req), req.params.id);
  return sendMessage(res, "Conversation deleted");
};

const upload = async (req: Request, res: Response) => {
  if (!req.file) {
    throw { status: 400, message: "No file uploaded" };
  }
  if (req.file.mimetype !== "application/pdf") {
    throw { status: 415, message: "Only PDF files are supported" };
  }

  const { conversationId } = validate(uploadSchema, req.body);
  const result = await attachDocument(
    currentUserId(req),
    conversationId,
    req.file.originalname,
    req.file.buffer,
  );

  return sendData(res, result, 201);
};

export { list, get, remove, upload };

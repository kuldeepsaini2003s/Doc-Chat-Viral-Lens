import { Request, Response } from "express";
import { deleteDocument } from "../index.js";
import { currentUserId } from "../../../shared/utils/currentUser.js";
import { sendMessage } from "../../../shared/utils/respond.js";

const remove = async (req: Request, res: Response) => {
  await deleteDocument(currentUserId(req), req.params.id);
  return sendMessage(res, "File deleted");
};

export { remove };

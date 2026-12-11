import { Response } from "express";

export function sendData<Data>(res: Response, data: Data, status = 200) {
  return res.status(status).json({ success: true, data });
}

export function sendMessage(res: Response, message: string, status = 200) {
  return res.status(status).json({ success: true, message });
}

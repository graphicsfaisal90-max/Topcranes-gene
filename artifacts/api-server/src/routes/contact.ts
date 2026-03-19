import { Router, type IRouter } from "express";
import { SubmitContactBody } from "@workspace/api-zod";
import { db, contactSubmissionsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { name, phone, email, message } = parsed.data;

  try {
    const [row] = await db
      .insert(contactSubmissionsTable)
      .values({ name, phone, email, message })
      .returning({ id: contactSubmissionsTable.id });

    res.status(201).json({ id: row.id, message: "Thank you! We will be in touch shortly." });
  } catch (err) {
    console.error("Failed to save contact submission:", err);
    res.status(500).json({ error: "An internal error occurred. Please try again later." });
  }
});

export default router;

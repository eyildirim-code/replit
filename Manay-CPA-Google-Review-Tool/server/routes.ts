import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFeedbackSchema } from "@shared/schema";
import { createHubSpotFeedback } from "./hubspot";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/feedback", async (req, res) => {
    try {
      const validatedData = insertFeedbackSchema.parse(req.body);
      const feedback = await storage.createFeedback(validatedData);
      
      if (validatedData.rating >= 1 && validatedData.rating <= 4) {
        console.log('[API] Triggering HubSpot ticket creation for negative feedback...');
        void createHubSpotFeedback({
          contactId: validatedData.contactId ?? null,
          rating: validatedData.rating,
          comments: validatedData.comments ?? null,
        }).catch((hubspotError) => {
          console.error('[API] ❌ HubSpot submission failed, but feedback was saved:', hubspotError.message);
          console.error('[API] Full HubSpot error:', hubspotError);
        });
      } else {
        console.log('[API] Rating is 5 stars, skipping HubSpot ticket creation');
      }
      
      res.json(feedback);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/feedback", async (_req, res) => {
    try {
      const feedbacks = await storage.getAllFeedback();
      res.json(feedbacks);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCardAnalysisSchema, insertPsaCertificateSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Card Analysis routes
  app.post("/api/card-analysis", async (req, res) => {
    try {
      const analysis = insertCardAnalysisSchema.parse(req.body);
      const result = await storage.createCardAnalysis(analysis);
      res.json(result);
    } catch (error) {
      res.status(400).json({ error: "Invalid analysis data" });
    }
  });

  app.get("/api/card-analysis/:id", async (req, res) => {
    try {
      const analysis = await storage.getCardAnalysis(req.params.id);
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analysis" });
    }
  });

  app.get("/api/card-analyses/recent", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const analyses = await storage.getRecentAnalyses(limit);
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recent analyses" });
    }
  });

  // PSA Certificate verification
  app.get("/api/psa/verify/:certNumber", async (req, res) => {
    try {
      const certNumber = req.params.certNumber;
      
      // Check if we already have this certificate
      let certificate = await storage.getPsaCertificate(certNumber);
      
      if (!certificate) {
        // Make API call to PSA
        const psaApiKey = process.env.PSA_API_KEY || process.env.VITE_PSA_API_KEY || "";
        
        if (!psaApiKey) {
          return res.status(500).json({ error: "PSA API key not configured" });
        }

        const response = await fetch(`https://api.psacard.com/publicapi/cert/GetByCertNumber/${certNumber}`, {
          headers: {
            'authorization': `bearer ${psaApiKey}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          if (response.status === 401) {
            return res.status(401).json({ error: "Invalid PSA API credentials" });
          }
          return res.status(response.status).json({ error: "PSA API request failed" });
        }

        const psaData = await response.json();
        console.log('PSA API Response:', JSON.stringify(psaData, null, 2));
        
        // PSA API returns data in PSACert object format
        if (!psaData.PSACert) {
          return res.status(404).json({ error: "Certificate not found" });
        }

        const certData = psaData.PSACert;
        
        // Store the certificate data with proper grade extraction
        const gradeValue = certData.CardGrade ? parseInt(certData.CardGrade.match(/\d+/)?.[0] || '0') : null;
        
        certificate = await storage.createPsaCertificate({
          certNumber,
          grade: gradeValue,
          cardDetails: psaData
        });
      }

      res.json(certificate);
    } catch (error) {
      console.error('PSA verification error:', error);
      res.status(500).json({ error: "Failed to verify PSA certificate" });
    }
  });

  // Image upload and analysis endpoint
  app.post("/api/analyze-card-image", async (req, res) => {
    try {
      const { imageData } = req.body;
      
      if (!imageData) {
        return res.status(400).json({ error: "No image data provided" });
      }

      // Simulate image analysis (in production, this would use computer vision)
      // For now, generate realistic but varied grades
      const baseGrade = 7 + Math.random() * 2.5; // 7.0 - 9.5 range
      const variance = 0.5;
      
      const cornersScore = Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance));
      const edgesScore = Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance));
      const centeringScore = Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance));
      const surfaceScore = Math.min(10, Math.max(1, baseGrade + (Math.random() - 0.5) * variance));
      
      const overallGrade = (cornersScore + edgesScore + centeringScore + surfaceScore) / 4;
      
      let gradeDescription = "Poor";
      if (overallGrade >= 9.5) gradeDescription = "Gem Mint";
      else if (overallGrade >= 9.0) gradeDescription = "Mint";
      else if (overallGrade >= 8.5) gradeDescription = "Near Mint-Mint+";
      else if (overallGrade >= 8.0) gradeDescription = "Near Mint";
      else if (overallGrade >= 7.0) gradeDescription = "Near Mint-";
      else if (overallGrade >= 6.0) gradeDescription = "Excellent-Mint";
      else if (overallGrade >= 5.0) gradeDescription = "Excellent";
      else if (overallGrade >= 4.0) gradeDescription = "Very Good-Excellent";
      else if (overallGrade >= 3.0) gradeDescription = "Very Good";
      else if (overallGrade >= 2.0) gradeDescription = "Good";

      const analysisResult = {
        imageUrl: imageData, // In production, save to storage and return URL
        overallGrade: Math.round(overallGrade * 10) / 10,
        cornersScore: Math.round(cornersScore * 10) / 10,
        edgesScore: Math.round(edgesScore * 10) / 10,
        centeringScore: Math.round(centeringScore * 10) / 10,
        surfaceScore: Math.round(surfaceScore * 10) / 10,
        gradeDescription,
        analysisDetails: {
          cornersNotes: cornersScore >= 9 ? "Sharp corners with minimal wear" : cornersScore >= 8 ? "Minor corner wear visible" : "Noticeable corner wear",
          edgesNotes: edgesScore >= 9 ? "Clean, crisp edges" : edgesScore >= 8 ? "Clean edges with slight roughness" : "Visible edge wear",
          centeringNotes: centeringScore >= 9 ? "Perfectly centered image" : centeringScore >= 8 ? "Well centered" : "Off-center image",
          surfaceNotes: surfaceScore >= 9 ? "Pristine surface condition" : surfaceScore >= 8 ? "Minor surface scratches visible" : "Noticeable surface wear"
        }
      };

      res.json(analysisResult);
    } catch (error) {
      console.error('Image analysis error:', error);
      res.status(500).json({ error: "Failed to analyze card image" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for booking inquiries
interface BookingInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  timeSlot: 'Lunch' | 'Dinner';
  guestCount: number;
  selectedPackage: string;
  estimatedTotal: number;
  specialRequests?: string;
  createdAt: string;
  status: 'Pending' | 'Confirmed' | 'Contacted';
}

const inquiries: BookingInquiry[] = [
  {
    id: "UGM-8041",
    name: "Chaudhry Kamran",
    phone: "+92 300 6654321",
    email: "kamran@example.com",
    eventType: "Baraat",
    eventDate: "2026-11-15",
    timeSlot: "Dinner",
    guestCount: 450,
    selectedPackage: "Gold Imperial",
    estimatedTotal: 1440000,
    specialRequests: "Special stage decor with white orchids and red carpet entry.",
    createdAt: new Date().toISOString(),
    status: "Confirmed"
  },
  {
    id: "UGM-8042",
    name: "Dr. Hamza Shah",
    phone: "+92 321 9876543",
    email: "hamza.shah@example.com",
    eventType: "Valima",
    eventDate: "2026-12-04",
    timeSlot: "Dinner",
    guestCount: 600,
    selectedPackage: "Platinum Royal",
    estimatedTotal: 2700000,
    specialRequests: "Live BBQ station and cold fire entrance setup.",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: "Pending"
  }
];

// Lazy load Gemini AI instance
function getGeminiAi() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", venue: "Usman Grand Marque, Faisalabad" });
});

// AI Event Planner & Budget Estimator Endpoint
app.post("/api/estimate-event", async (req, res) => {
  try {
    const { eventType, guestCount, budgetRange, preferredHall, season, customNotes } = req.body;

    const ai = getGeminiAi();
    if (!ai) {
      // Fallback response if Gemini API key is not configured
      return res.json({
        success: true,
        isFallback: true,
        data: {
          summary: `Professional planning summary for your ${eventType || 'wedding'} event at Usman Grand Marque with ${guestCount || 300} guests.`,
          estimatedCostPkr: (guestCount || 300) * 3200,
          costPerHeadPkr: 3200,
          recommendedHall: preferredHall || (guestCount > 600 ? "Grand Royal Marquee (Hall A)" : "Executive Crystal Hall (Hall B)"),
          suggestedMenu: [
            "Special Chicken Mutton Biryani",
            "Mutton Karahi (Desi Ghee)",
            "Live Barbecue Seekh Kabab",
            "Assorted Tandoori Naan & Kulcha",
            "Fresh Garden Salad & Mint Raita",
            "Shahi Kheer & Warm Gulab Jamun",
            "Soft Drinks & Mineral Water"
          ],
          decorTheme: "Gold & Ivory Royal Floral Stage with Ambient Crystal Chandelier Lighting",
          proTips: [
            "Book at least 3 to 4 months in advance for peak wedding season (November to February).",
            "Night dinner slots (7:30 PM - 10:00 PM) offer maximum ambiance with stage illumination.",
            "Ask our event manager about complimentary bridal room access and valet service."
          ]
        }
      });
    }

    const prompt = `You are the master event planner for 'Usman Grand Marque', a top luxury wedding banquet hall located on Millat Road, Faisalabad, Pakistan.
    
    A client is asking for a detailed event plan and cost estimation.
    Event Type: ${eventType || 'Wedding / Baraat'}
    Guest Count: ${guestCount || 300}
    Preferred Hall: ${preferredHall || 'Any'}
    Target Budget Level: ${budgetRange || 'Gold Standard'}
    Season/Month: ${season || 'Peak Season'}
    Client Custom Requests: ${customNotes || 'None'}

    Provide a realistic, luxurious, and highly tailored event consultation response in JSON format matching this schema strictly:
    {
      "summary": "Warm professional opening statement welcoming them to Usman Grand Marque and summarizing their event requirements.",
      "estimatedCostPkr": number (total estimate in Pakistani Rupees, e.g. 960000),
      "costPerHeadPkr": number (price per guest in PKR, e.g. 3200),
      "recommendedHall": "Hall A (Grand Royal Marquee)" or "Hall B (Executive Crystal Hall)",
      "suggestedMenu": ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6"],
      "decorTheme": "Descriptive aesthetic recommendation (e.g. Emerald & Gold Mughal Royale with White Rose Backdrop)",
      "proTips": ["Tip 1 regarding timing/Faisalabad weather/catering", "Tip 2", "Tip 3"]
    }
    Return ONLY valid raw JSON with no markdown formatting around it if possible, or standard clean JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "";
    const parsed = JSON.parse(text);
    return res.json({ success: true, isFallback: false, data: parsed });
  } catch (error: any) {
    console.error("Gemini AI planning error:", error);
    // Graceful fallback
    const guestCount = req.body.guestCount || 300;
    return res.json({
      success: true,
      isFallback: true,
      data: {
        summary: `Custom event estimate for ${req.body.eventType || 'Event'} at Usman Grand Marque, Millat Road, Faisalabad.`,
        estimatedCostPkr: guestCount * 3200,
        costPerHeadPkr: 3200,
        recommendedHall: guestCount > 500 ? "Grand Royal Marquee (Hall A)" : "Executive Crystal Hall (Hall B)",
        suggestedMenu: [
          "Special Mutton Biryani / Chicken Pulao",
          "Mutton Karahi",
          "Chicken Tikka Boti",
          "Hot Naan & Roti",
          "Shahi Kheer",
          "Cold Drinks & Mineral Water"
        ],
        decorTheme: "Warm Crystal Lights & Fresh Flower Stage Setup",
        proTips: [
          "Contact our desk at +92 325 7910222 to lock your event date.",
          "Our hall closes at 10:00 PM per Punjab provincial event regulations.",
          "Valet parking for up to 250 cars is included with Hall A bookings."
        ]
      }
    });
  }
});

// Submit Booking Inquiry
app.post("/api/submit-inquiry", (req, res) => {
  const { name, phone, email, eventType, eventDate, timeSlot, guestCount, selectedPackage, estimatedTotal, specialRequests } = req.body;

  if (!name || !phone || !eventType || !eventDate || !guestCount) {
    return res.status(400).json({ error: "Please fill in all required fields (Name, Phone, Event Type, Date, Guest Count)." });
  }

  const id = `UGM-${Math.floor(1000 + Math.random() * 9000)}`;
  const newInquiry: BookingInquiry = {
    id,
    name,
    phone,
    email: email || "",
    eventType,
    eventDate,
    timeSlot: timeSlot || "Dinner",
    guestCount: Number(guestCount),
    selectedPackage: selectedPackage || "Custom Package",
    estimatedTotal: Number(estimatedTotal) || Number(guestCount) * 3200,
    specialRequests: specialRequests || "",
    createdAt: new Date().toISOString(),
    status: "Pending"
  };

  inquiries.unshift(newInquiry);

  // Formulate pre-filled WhatsApp link for +92 325 7910222
  const whatsappMessage = encodeURIComponent(
    `*Usman Grand Marque Booking Inquiry*\n\n` +
    `*Inquiry ID:* ${id}\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Event:* ${eventType}\n` +
    `*Date:* ${eventDate} (${timeSlot || 'Dinner'})\n` +
    `*Guests:* ${guestCount}\n` +
    `*Package:* ${selectedPackage || 'Custom'}\n` +
    `*Estimated Total:* PKR ${(Number(estimatedTotal) || Number(guestCount) * 3200).toLocaleString()}\n` +
    `*Notes:* ${specialRequests || 'None'}\n\n` +
    `Please confirm date availability and package details!`
  );

  const whatsappUrl = `https://wa.me/923257910222?text=${whatsappMessage}`;

  return res.json({
    success: true,
    inquiry: newInquiry,
    whatsappUrl
  });
});

// Get all inquiries (Admin view)
app.get("/api/inquiries", (_req, res) => {
  res.json({ inquiries });
});

// Update inquiry status
app.patch("/api/inquiries/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const item = inquiries.find(i => i.id === id);
  if (item) {
    item.status = status;
    return res.json({ success: true, inquiry: item });
  }
  return res.status(404).json({ error: "Inquiry not found" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening at http://localhost:${PORT}`);
  });
}

startServer();

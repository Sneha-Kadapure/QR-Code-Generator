
import express from "express";
import cors from "cors";
import qr from "qr-image";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        message: "QR Generator API is running!"
    });
});

// Generate QR Code
app.post("/generate", (req, res) => {
    try {
        const { url } = req.body;

        // Check if URL exists
        if (!url || typeof url !== "string" || !url.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid URL."
            });
        }

        const trimmedUrl = url.trim();

        // Validate URL
        let parsedURL;

        try {
            parsedURL = new URL(
                /^https?:\/\//i.test(trimmedUrl)
                    ? trimmedUrl
                    : `https://${trimmedUrl}`
            );
        } catch {
            return res.status(400).json({
                success: false,
                message: "Invalid URL format."
            });
        }

        if (
            !["http:", "https:"].includes(parsedURL.protocol) ||
            !parsedURL.hostname.includes(".")
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid HTTP or HTTPS URL."
            });
        }

        // Generate QR Code using your original logic
        const qr_svg = qr.image(parsedURL.href, {
            type: "png",
            size: 8,
            margin: 2
        });

        // Send PNG image to frontend
        res.setHeader("Content-Type", "image/png");

        qr_svg.on("error", (error) => {
            console.error("QR generation error:", error);

            if (!res.headersSent) {
                res.status(500).json({
                    success: false,
                    message: "QR generation failed."
                });
            } else {
                res.destroy(error);
            }
        });

        qr_svg.pipe(res);

    } catch (error) {
        console.error("Server error:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
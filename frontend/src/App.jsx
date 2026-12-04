
import React, { useState } from "react";
import {
  QrCode,
  Link2,
  Download,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

import "./App.css";

export default function App() {
  const [url, setUrl] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generateQR = async () => {
    if (!url.trim()) {
      setError("Please enter a URL to continue.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${import.meta.env.VITE_API_URL}/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url: url.trim() }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to generate QR code.");
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);

      setQrCode((previous) => {
        if (previous) URL.revokeObjectURL(previous);
        return imageUrl;
      });

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    if (!qrCode) return;

    const a = document.createElement("a");
    a.href = qrCode;
    a.download = "qrcode.png";
    a.click();
  };

  const copyURL = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy URL.");
    }
  };

  const reset = () => {
    if (qrCode) URL.revokeObjectURL(qrCode);

    setUrl("");
    setQrCode("");
    setError("");
    setCopied(false);
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">
            <QrCode size={23} />
          </div>

          <span>
            Qr<span>Craft</span>
          </span>
        </div>

        <div className="trust-label">
          <ShieldCheck size={17} />
          Free & Easy to Use
        </div>
      </nav>

      {/* Main Content */}
      <main className="main">

        {/* Heading */}
        <div className="heading">

          <div className="tag">
            <Sparkles size={14} />
            YOUR QR CODE, IN SECONDS
          </div>

          <h1>
            Create QR codes.
            <span>Share anything.</span>
          </h1>

          <p>
            Turn any website link into a QR code.
            Simple, instant, and completely free.
          </p>

        </div>

        {/* Generator Card */}
        <div className="generator-card">

          {/* Input Section */}
          <section className="input-section">

            <div className="section-title">

              <div className="section-icon">
                <Link2 size={20} />
              </div>

              <div>
                <h2>Enter your link</h2>
                <p>What would you like to share?</p>
              </div>

            </div>

            <label htmlFor="website-url">
              Website URL
            </label>

            <input
              id="website-url"
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") generateQR();
              }}
              placeholder="https://example.com"
              className="url-input"
            />

            <p className="helper-text">
              Paste your full website link here.
            </p>

            {error && (
              <p className="error">{error}</p>
            )}

            <button
              onClick={generateQR}
              disabled={loading}
              className="generate-btn"
            >
              {loading ? (
                "Generating..."
              ) : (
                <>
                  Generate QR Code
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            {/* Steps */}
            <div className="steps">

              <h3>THREE SIMPLE STEPS</h3>

              {[
                ["01", "Enter your website URL"],
                ["02", "Generate your QR code"],
                ["03", "Download and share it"],
              ].map(([number, text]) => (
                <div className="step" key={number}>
                  <span className="step-number">
                    {number}
                  </span>

                  <span>{text}</span>
                </div>
              ))}

            </div>

          </section>

          {/* Preview Section */}
          <section className="preview-section">

            <div className="preview-header">
              <h2>Your QR Code</h2>

              <span className="format-label">
                PNG
              </span>
            </div>

            {/* QR Display */}
            <div className="qr-box">

              {qrCode ? (

                <img
                  src={qrCode}
                  alt="Generated QR Code"
                />

              ) : (

                <div className="qr-placeholder">

                  <div className="qr-placeholder-icon">
                    <QrCode size={54} />
                  </div>

                  <p>
                    Your QR code will appear here
                  </p>

                  <small>
                    Enter a link to get started
                  </small>

                </div>

              )}

            </div>

            {/* Actions */}
            {qrCode ? (

              <div className="qr-actions">

                <button
                  onClick={downloadQR}
                  className="download-btn"
                >
                  <Download size={17} />
                  Download QR Code
                </button>

                <div className="secondary-actions">

                  <button
                    onClick={copyURL}
                    className="secondary-btn"
                  >
                    {copied ? (
                      <Check size={16} />
                    ) : (
                      <Copy size={16} />
                    )}

                    {copied ? "Copied" : "Copy URL"}
                  </button>

                  <button
                    onClick={reset}
                    className="secondary-btn"
                  >
                    <RotateCcw size={16} />
                    Reset
                  </button>

                </div>

              </div>

            ) : (

              <p className="helper-text">
                Your generated QR code will be ready to download.
              </p>

            )}

          </section>

        </div>

        {/* Bottom Note */}
        <div className="bottom-note">
          <ShieldCheck size={15} />
          No registration required. Just generate and download.
        </div>

      </main>

      {/* Footer */}
      <footer className="footer">
        © 2026 QrCraft · Make sharing simpler.
      </footer>

    </div>
  );
}

const Tesseract = require("tesseract.js");

function normalizeAmount(rawValue) {
  const cleaned = rawValue.replace(/[^\d.,]/g, "").replace(/,/g, ".");
  const parsed = parseFloat(cleaned);
  return Number.isNaN(parsed) ? null : parsed;
}

function normalizeDate(rawValue) {
  const cleaned = rawValue.trim();
  const isoMatch = cleaned.match(/\d{4}-\d{2}-\d{2}/);
  if (isoMatch) return isoMatch[0];

  const parts = cleaned.match(/(\d{1,4})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (!parts) return null;

  let [, p1, p2, p3] = parts;
  if (p1.length === 4) {
    return `${p1}-${p2.padStart(2, "0")}-${p3.padStart(2, "0")}`;
  }

  if (p3.length === 2) {
    p3 = `20${p3}`;
  }

  return `${p3}-${p2.padStart(2, "0")}-${p1.padStart(2, "0")}`;
}

function parseInvoiceText(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const result = {
    amount: null,
    category: null,
    date: null,
    notes: null,
  };

  const amountRegex =
    /(?:total|amount|grand total|subtotal)[:\s]*([$]?\d[\d.,]*)/i;
  const dateRegex =
    /(?:date|invoice date|due date)[:\s]*(\d{1,4}[\/\-.]\d{1,2}[\/\-.]\d{2,4})/i;
  const categoryRegex = /(?:category)[:\s]*(.+)/i;
  const notesRegex = /(?:notes?)[:\s]*(.+)/i;

  for (const line of lines) {
    if (!result.amount) {
      const match = line.match(amountRegex);
      if (match) {
        result.amount = normalizeAmount(match[1]);
      }
    }

    if (!result.date) {
      const match = line.match(dateRegex);
      if (match) {
        result.date = normalizeDate(match[1]);
      }
    }

    if (!result.category) {
      const match = line.match(categoryRegex);
      if (match) {
        result.category = match[1].trim();
      }
    }

    if (!result.notes) {
      const match = line.match(notesRegex);
      if (match) {
        result.notes = match[1].trim();
      }
    }
  }

  if (!result.category) {
    const candidate = lines.find((line) =>
      /food|travel|transport|office|utility|shopping/i.test(line),
    );
    if (candidate) result.category = candidate;
  }

  if (!result.notes) {
    const notesLine = lines.find((line) =>
      /memo|description|details|note/i.test(line),
    );
    if (notesLine) result.notes = notesLine;
  }

  return result;
}

async function ocrInvoice(req, res) {
  console.log("I am innnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn");
  // if (!req.file) {
  //   return res.status(400).json({ error: "Invoice file is required" });
  // }

  // try {
  //   const { data } = await Tesseract.recognize(req.file.buffer, "eng");
  //   const parsed =
  //     data.text && data.text.trim()
  //       ? parseInvoiceText(data.text)
  //       : { amount: null, category: null, date: null, notes: null };
  //   return res.json({ text: data.text, parsed });
  // } catch (err) {
  //   return res
  //     .status(500)
  //     .json({ error: "OCR processing failed", details: err.message });
  // }
}

module.exports = {
  ocrInvoice,
};

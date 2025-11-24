import { PDFDocument, TextAlignment } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import VerdanaBold from "../assets/fonts/verdanab.ttf";
import { sponsorLogos } from "../assets/logos";

import Dealership from "../assets/certificates/dealership_new.pdf";

import QRCode from "qrcode";

/**
 * Generate PNG bytes (Uint8Array) from text for embedding.
 * @param {string} text
 * @param {object} opts optional QR options forwarded to qrcode
 * @returns {Uint8Array}
 */
async function generateQrPng(text, opts = { margin: 1, scale: 4 }) {
    // returns data URL e.g. "data:image/png;base64,..."
    const dataUrl = await QRCode.toDataURL(text, {
        margin: opts.margin,
        scale: opts.scale,
    });

    const base64 = dataUrl.split(",")[1];
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

export default async function PdfEncoder(
    name,
    fromDate,
    toDate,
    address,
    sponsor,
    control_no
) {
    if (!name || !address || !sponsor || !control_no) return;

    let brandLogoSelected = "";

    sponsorLogos.forEach((element) => {
        if (element.name === sponsor) brandLogoSelected = element.logo_path;
    });

    // Get Selected Font (from dropdown sana)
    const formSelected = Dealership;

    // const brandLogoSelected = brandLogos[0];

    // Load Fonts and Image, convert to bytes
    const formPdfBytes = await fetch(formSelected).then((res) =>
        res.arrayBuffer()
    );
    const pdfDoc = await PDFDocument.load(formPdfBytes);

    const logoBytes = await fetch(brandLogoSelected).then((res) =>
        res.arrayBuffer()
    );

    const logo = await pdfDoc.embedPng(logoBytes);

    // Embed Verdana Font
    pdfDoc.registerFontkit(fontkit);
    const fontBytes = await fetch(VerdanaBold).then((res) => res.arrayBuffer());
    const verdanaBold = await pdfDoc.embedFont(fontBytes);

    const form = pdfDoc.getForm();

    const nameField = form.getTextField("name");
    const addressField = form.getTextField("address");
    const sponsorImageField = form.getButton("sponsor_brand");
    const controlNumber = form.getTextField("control_no");
    const date = form.getTextField("date");

    // generate string URL
    const baseUrl = import.meta.env.VITE_EXTERNAL_URL;

    // Create a proper URL object
    const url = new URL(baseUrl);
    url.searchParams.set("company", name);
    url.searchParams.set("control_no", control_no);

    // generate QR png bytes from control_no
    const qrPngBytes = await generateQrPng(
        url.toString(),
        { margin: 1, scale: 6 }
    ); // scale increases resolution
    // embed png into pdf
    const qrImage = await pdfDoc.embedPng(qrPngBytes);
    const qrLink = form.getButton("qr_link");
    qrLink.setImage(qrImage);

    // Default Setting
    // Set Font Styles, Set Text and Lastly, update apperances
    controlNumber.setText(control_no);

    nameField.setAlignment(TextAlignment.Center);
    nameField.setText(name);
    nameField.setFontSize(25);
    nameField.updateAppearances(verdanaBold);

    // Address
    addressField.setText(address);

    // Image
    sponsorImageField.setImage(logo);

    const options = { year: "numeric", month: "long", day: "numeric" };
    date.setText(
        `Valid from ${new Date(fromDate).toLocaleDateString(
            "en-US",
            options
        )} - ${new Date(toDate).toLocaleDateString("en-US", options)}`
    );

    form.flatten();
    const pdfBytes = await pdfDoc.save({
        useObjectStreams: false,
        compress: false,
    });

    return pdfBytes;
}

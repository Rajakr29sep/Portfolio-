require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files (your portfolio)
app.use(express.static(__dirname));

const path = require("path");


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


app.post("/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const escapeHtml = (value) =>
            String(value).replace(/[&<>"']/g, (char) => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]);

        const { data, error } = await resend.emails.send({
            // For testing. Replace after verifying your domain.
            from: "Portfolio <onboarding@resend.dev>",

            to: [
                process.env.EMAIL_USER,
                process.env.EMAIL_USER2
            ].filter(Boolean),

            replyTo: email,

            subject: `Portfolio Contact: ${subject}`,

            html: `
                <h2>New Portfolio Message</h2>
                <hr />
                <p><b>Name:</b> ${escapeHtml(name)}</p>
                <p><b>Email:</b> ${escapeHtml(email)}</p>
                <p><b>Subject:</b> ${escapeHtml(subject)}</p>
                <p><b>Message:</b></p>
                <p>${escapeHtml(message)}</p>
            `
        });

        if (error) {
            console.error("Resend Error:", error);

            return res.status(500).json({
                success: false,
                message: "Email delivery failed"
            });
        }

        console.log("Email accepted by Resend:", data.id);

        return res.json({
            success: true,
            message: "Message sent successfully"
        });

    } catch (err) {
        console.error("Contact API Error:", err);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
});


});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
    console.log(`Server Running on Port ${process.env.PORT || 3000}`);
});

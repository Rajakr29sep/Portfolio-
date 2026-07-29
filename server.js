require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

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

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            replyTo: email,

            to: [
                process.env.EMAIL_USER,
                process.env.EMAIL_USER2
            ],

            subject: `Portfolio Contact: ${subject}`,

            html: `
                <h2>📩 New Portfolio Message</h2>

                <hr>

                <p><b>Name:</b> ${name}</p>

                <p><b>Email:</b> ${email}</p>

                <p><b>Subject:</b> ${subject}</p>

                <p><b>Message:</b></p>

                <p>${message}</p>
            `
        });

        res.json({
            success: true
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false
        });

    }

});

// app.listen(process.env.PORT, "0.0.0.0", () => {

//     console.log(`Server Running on Port ${process.env.PORT}`);

// });

module.exports = app;
import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') return res.status(405).end();

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Missing required fields.' });
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS,
        },
    });

    try {
        await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: 'adrien.roques.31000@gmail.com',
            subject: `Contact form from ${name}`,
            text: message,
            replyTo: email,
        });
        res.status(200).json({ ok: true });
    } catch (error: any) {
        console.error('Email send error:', error);
        res.status(500).json({ error: 'Failed to send email.', debug: error?.message || error });
    }
}
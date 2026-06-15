import express from 'express';
import * as dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const router = express.Router();
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

router.route('/').get((req, res) => {
    res.send('Hello From ImaGen!');
});

router.route('/').post(async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ message: "Prompt is required" });

        const response = await openai.images.generate({
            model:"gpt-image-2",
            prompt:prompt,
            n: 1,
            size: '1024x1024', // Fixed the size format
        });

        const image = response.data[0].b64_json;
        console.log("Base64 string snippet:", image.substring(0, 50));
        res.status(200).json({ photo: image });
    } catch (error) {
        console.error("API Error: ", error);
        res.status(500).json({ message: error?.message || "Something went wrong" });
    }
});

export default router;
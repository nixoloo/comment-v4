
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { draft, stance, post } = req.body;

  const prompt = `
You are an expert in executive-level communication.
Refine the following user comment to be concise, precise, and high-quality, suitable for executives.
Maintain the user's stance: ${stance}.
Keep it 2-4 sentences max.
Do not use hype, emojis, or filler.

Executive post: "${post}"

User draft: "${draft}"
`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3,
    });
    const refined = completion.choices[0].message.content;
    res.status(200).json({ refined });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error" });
  }
}

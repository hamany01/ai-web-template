import axios from 'axios';
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
export async function askGPT(prompt) {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
    },
    { headers: { Authorization: `Bearer ${API_KEY}` } }
  );
  return response.data.choices[0].message.content;
}

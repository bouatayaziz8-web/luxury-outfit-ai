import OpenAI from "openai";
export const config = { runtime: "edge" };

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // ta clé reste cachée ici
});

export default async (req) => {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city");
  const temp = searchParams.get("temp");
  const weather = searchParams.get("weather");

  const prompt = `
  Tu es un styliste de mode de luxe à Paris.
  Donne-moi 3 idées de tenues adaptées à :
  - Ville : ${city}
  - Température : ${temp}°C
  - Temps : ${weather}
  Chaque tenue doit inclure : pantalon, t-shirt, sweat ou veste, chaussures.
  Style : moderne, chic et réaliste.
  Donne uniquement la liste JSON des 3 tenues.
  `;

  const completion = await client.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
  });

  const text = completion.output[0].content[0].text;
  return new Response(text, { headers: { "Content-Type": "application/json" } });
};

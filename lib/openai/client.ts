import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeReceipt(imageBase64: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Lütfen bu görüntüyü analiz et ve bir fatura/makbuz ise aşağıdaki bilgileri JSON formatında çıkar:
              - date (YYYY-MM-DD formatında)
              - amount (sayı olarak, TL işareti olmadan)
              - merchant (firma/mağaza adı)
              - category (şunlardan biri: "Gıda & Market", "Ulaşım", "Eğlence & Hobi", "Sağlık", "Faturalar", "Restoran & Cafe", "Alışveriş", "Eğitim", "Diğer")
              - description (kısa açıklama, isteğe bağlı)

              Sadece JSON formatında yanıt ver, başka hiçbir metin ekleme.
              Eğer görüntü bir fatura/makbuz değilse, error: "Bu bir fatura veya makbuz değil" şeklinde yanıt ver.`,
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
              },
            },
          ],
        },
      ],
      max_tokens: 500,
      temperature: 0.2,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    const result = JSON.parse(content);

    if (result.error) {
      throw new Error(result.error);
    }

    return {
      date: result.date,
      amount: parseFloat(result.amount),
      merchant: result.merchant,
      category: result.category,
      description: result.description || '',
      confidence: 0.9,
    };
  } catch (error) {
    console.error('Error analyzing receipt:', error);
    throw error;
  }
}

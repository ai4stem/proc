export async function generatePhysicsDiagram(
  apiKey: string,
  prompt: string
): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-preview-image-generation:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are a physics diagram generator. Create a precise, educational physics force diagram. ${prompt}
                
                Important requirements:
                - White background
                - Clear Korean and/or English labels
                - Colored arrows for different forces
                - Professional physics textbook style
                - High contrast and clear visibility`,
              },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ['IMAGE', 'TEXT'],
        },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || '이미지 생성에 실패했습니다.');
  }

  const data = await response.json();
  const parts = data.candidates?.[0]?.content?.parts || [];

  for (const part of parts) {
    if (part.inlineData?.mimeType?.startsWith('image/')) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }

  throw new Error('이미지 데이터를 찾을 수 없습니다.');
}

export function validateApiKey(key: string): boolean {
  return key.trim().length > 10;
}

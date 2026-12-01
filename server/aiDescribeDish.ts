import { GoogleGenAI } from '@google/genai';

export interface DescribeDishResult {
  status: number;
  payload: { description?: string; error?: string };
}

export function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return key;
}

export async function describeDishWithAI(
  rawBody: unknown
): Promise<DescribeDishResult> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as {
    name?: unknown;
    ingredients?: unknown;
    category?: unknown;
  };

  const dishName = typeof body.name === 'string' ? body.name.trim() : '';
  const ingredients =
    typeof body.ingredients === 'string' ? body.ingredients.trim() : '';
  const category =
    typeof body.category === 'string' ? body.category.trim() : '';

  if (!dishName || !ingredients) {
    return {
      status: 400,
      payload: {
        error:
          'Informe o nome do prato e os ingredientes principais para gerar uma descrição.',
      },
    };
  }

  if (dishName.length > 120 || ingredients.length > 400 || category.length > 60) {
    return {
      status: 400,
      payload: {
        error:
          'Os textos informados excedem o limite permitido para geração da descrição.',
      },
    };
  }

  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return {
      status: 503,
      payload: {
        error:
          'Assistente de IA indisponível no momento: nenhuma chave GEMINI_API_KEY está configurada no servidor. Você pode escrever a descrição manualmente.',
      },
    };
  }

  try {
    const prompt = [
      `Prato: ${dishName}`,
      category ? `Categoria: ${category}` : '',
      `Ingredientes principais: ${ingredients}`,
    ]
      .filter(Boolean)
      .join('\n');

    const systemInstruction =
      'Você é um assistente de cardápio para uma marmitaria brasileira acolhedora. Escreva apenas UMA descrição comercial curta (1 a 2 frases, no máximo 220 caracteres), em português brasileiro natural, apetitosa, simples e honesta, destacando apenas os ingredientes informados. Não invente ingredientes novos, não use emojis, não use aspas e não inclua preços.';

    const attempts: Array<{
      model: string;
      timeoutMs: number;
    }> = [
      {
        model: 'gemini-4-hydrogen',
        timeoutMs: 10000,
      },
      {
        model: 'gemini-3.1-flash-lite',
        timeoutMs: 12000,
      },
      {
        model: 'gemini-2.5-flash',
        timeoutMs: 12000,
      },
    ];

    let description = '';
    let lastError: unknown = null;

    for (let i = 0; i < attempts.length; i += 1) {
      const { model, timeoutMs } = attempts[i];
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          timeout: timeoutMs,
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction,
          },
        });
        description = response.text?.trim().replace(/^["']|["']$/g, '') ?? '';
        if (description) {
          break;
        }
      } catch (attemptErr: unknown) {
        lastError = attemptErr;
        const errMsg =
          attemptErr instanceof Error ? attemptErr.message : String(attemptErr);
        const errStatus =
          typeof (attemptErr as { status?: unknown })?.status === 'number'
            ? (attemptErr as { status: number }).status
            : 500;

        const isAuthFailure =
          errStatus === 401 ||
          errStatus === 403 ||
          errMsg.includes('API_KEY') ||
          errMsg.toLowerCase().includes('api key');

        if (isAuthFailure || i === attempts.length - 1) {
          throw attemptErr;
        }

        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    }

    if (!description) {
      if (lastError) {
        throw lastError;
      }
      return {
        status: 502,
        payload: {
          error:
            'Não foi possível gerar uma sugestão agora. Tente novamente ou preencha manualmente.',
        },
      };
    }

    return {
      status: 200,
      payload: { description },
    };
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Erro desconhecido ao consultar IA.';
    const status =
      typeof (err as { status?: unknown })?.status === 'number'
        ? (err as { status: number }).status
        : 500;

    console.warn('[AI describe-dish]', status, message);

    if (
      status === 401 ||
      status === 403 ||
      message.includes('API_KEY') ||
      message.toLowerCase().includes('api key')
    ) {
      return {
        status: 502,
        payload: {
          error:
            'A chave da API de IA configurada no servidor foi recusada. Verifique a variável GEMINI_API_KEY nas configurações do servidor ou escreva a descrição manualmente.',
        },
      };
    }

    if (status === 400) {
      return {
        status: 400,
        payload: {
          error:
            'Não foi possível processar o pedido para a IA agora. Tente novamente ou escreva a descrição manualmente.',
        },
      };
    }

    if (status === 404) {
      return {
        status: 502,
        payload: {
          error:
            'O modelo de IA configurado não foi encontrado ou não está liberado para esta chave.',
        },
      };
    }

    if (status === 429) {
      return {
        status: 429,
        payload: {
          error:
            'Limite temporário de solicitações à IA atingido. Aguarde alguns instantes ou escreva manualmente.',
        },
      };
    }

    if (status === 503) {
      return {
        status: 503,
        payload: {
          error:
            'Serviço de IA temporariamente sobrecarregado. Tente novamente em instantes ou preencha manualmente.',
        },
      };
    }

    if (
      status === 504 ||
      message.toLowerCase().includes('timeout') ||
      message.toLowerCase().includes('aborted')
    ) {
      return {
        status: 504,
        payload: {
          error:
            'O assistente de IA demorou para responder. Tente novamente ou preencha a descrição manualmente.',
        },
      };
    }

    return {
      status: 500,
      payload: {
        error:
          'Falha temporária de comunicação com o assistente de IA. Você pode tentar novamente ou digitar a descrição manualmente.',
      },
    };
  }
}

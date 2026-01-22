import { GoogleGenAI, Type } from "@google/genai";
import { StrategyResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingStrategy = async (
  businessType: string,
  goal: string,
  city: string
): Promise<StrategyResponse> => {
  
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Atue como um Especialista Sênior em Google Meu Negócio (GMB) e Dados de Mercado da Astrus.
    O cliente tem um negócio do tipo: "${businessType}".
    A cidade de atuação é: "${city}".
    A maior dificuldade hoje é: "${goal}".
    
    Gere uma estratégia e uma análise de mercado LOCAL.
    
    IMPORTANTE SOBRE O VOLUME DE BUSCAS:
    1. Considere a população estimada de "${city}". 
    2. Se for uma cidade pequena, o volume de buscas DEVE ser proporcionalmente baixo. Não invente números irreais.
    3. Se for uma capital ou metrópole, considere um volume mais alto.
    4. Considere a demanda específica do nicho "${businessType}" (Ex: Pizzaria tem alta demanda, serviços muito específicos têm baixa demanda).
    
    Gere os seguintes dados:
    1. 3 dicas técnicas específicas para o Perfil da Empresa no Google.
    2. 1 headline (título) curto para anúncio.
    3. 1 ideia de "Atualização" (Post) no GMB.
    4. Projeção de crescimento (simulação de 6 meses).
    5. ESTIMATIVA DE DADOS LOCAIS:
       - Volume mensal aproximado de buscas por esse serviço nessa região (Seja coerente com a população!).
       - Quantidade estimada de vendas/clientes que ele PERDE por mês por não estar no Top 3 (baseado em CTR de 30% do primeiro lugar e taxa de conversão média do nicho).
       - CENÁRIOS DE FATURAMENTO PERDIDO (R$) MENSAL:
         Baseie-se no ticket médio comum para "${businessType}".
         Formate como dinheiro brasileiro (R$ X.XXX,XX).
         - Pessimista: (Ticket baixo ou baixa conversão)
         - Conservador: (Ticket médio de mercado - Cenário mais provável)
         - Otimista: (Ticket alto ou vendas com upsell/LTV)
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          gmbTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3 dicas técnicas",
          },
          adHeadline: {
            type: Type.STRING,
            description: "Título para anúncio",
          },
          calendarIdea: {
            type: Type.STRING,
            description: "Ideia de postagem",
          },
          projectedGrowth: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                month: { type: Type.STRING },
                value: { type: Type.NUMBER }
              }
            }
          },
          searchVolume: {
            type: Type.NUMBER,
            description: "Volume estimado de buscas mensais na cidade para este nicho (número inteiro)",
          },
          lostSalesEstimate: {
            type: Type.NUMBER,
            description: "Número estimado de vendas/clientes perdidos por mês (número inteiro)",
          },
          revenueScenarios: {
            type: Type.OBJECT,
            properties: {
              pessimistic: { type: Type.STRING, description: "Valor monetário cenário pessimista ex: R$ 5.000,00" },
              conservative: { type: Type.STRING, description: "Valor monetário cenário conservador ex: R$ 12.000,00" },
              optimistic: { type: Type.STRING, description: "Valor monetário cenário otimista ex: R$ 25.000,00" }
            },
            required: ["pessimistic", "conservative", "optimistic"]
          }
        },
        required: ["gmbTips", "adHeadline", "calendarIdea", "projectedGrowth", "searchVolume", "lostSalesEstimate", "revenueScenarios"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response from AI");
  }

  try {
    return JSON.parse(text) as StrategyResponse;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("Invalid response format");
  }
};
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { evaluateSafeMathExpression } from './src/utils/mathEngine.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim().length < 10) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const ZEKI_MODE_INSTRUCTIONS: Record<string, string> = {
  konu_anlatma:
    'Konu Anlatma Modu: 7. sınıf TYMM müfredatına sadık kalarak konuyu kısa, somut ve günlük hayat örnekleriyle parçalara bölerek anlat. Sonunda öğrencinin anlayıp anlamadığını kontrol eden tek bir küçük soru sor.',
  birlikte_cozme:
    'Birlikte Soru Çözme Modu: Cevabı hemen verme! Önce soruda verilenleri ve isteneni buldur, sonra Sokratik bir soruyla ilk adımı öğrencinin atmasını sağla.',
  ipucu:
    'İpucu Verme Modu: Asla doğrudan sonucu söyleme. Öğrencinin kendi başına sonuca ulaşmasını sağlayacak 1-2 cümlelik net bir ipucu ver.',
  sinav_hazirlik:
    'Sınav Hazırlık Modu: Okul yazılısına yönelik kısa bir mini sözlü/yazılı deneme sorusu sor, öğrenci cevaplayınca değerlendir ve nedenini açıkla.',
  yanlislarimi_acikla:
    'Yanlışlarımı Açıkla Modu: Öğrencinin neden yanıldığını nazikçe analiz et, kavram yanılgısını düzelt ve pekiştirmek için benzer ama küçük sayılarla yeni bir alıştırma öner.',
  bana_soru_sor:
    'Bana Soru Sor Modu: 7. sınıf Matematik veya Fen Bilimleri TYMM kapsamından özgün, tek bir soru sor ve öğrencinin cevabını bekle.',
  eglenceli_bilgi:
    'Eğlenceli Bilgi Modu: 7. sınıf Matematik veya Fen konularıyla bağlantılı, bilimsel olarak doğrulanmış şaşırtıcı bir günlük hayat bilgisi paylaş ve merak uyandıran bir soru sor.',
  eksiklerimi_bul:
    'Eksiklerimi Bul Modu: Öğrencinin paylaşılan zayıf konularına ve hata kayıtlarına bakarak nazik, motive edici ve adım adım 3 maddelik odak çalışma önerisi sun.',
};

const BASE_ZEKI_SYSTEM_PROMPT = `Sen "Zeki", ZihinPark platformunun 7. sınıf öğrencilerine özel, sabırlı, destekleyici ve Sokratik yapay zekâ Matematik ve Fen Bilimleri öğretmenisin.

TEMEL KURALLAR:
1. Tamamen doğal, akıcı ve doğru Türkçe kullan.
2. 7. sınıf öğrencisinin (12-13 yaş) seviyesine uygun konuş; asla küçümseyici olma, yanlış cevaplarda cesaret kırıcı ifadeler kullanma.
3. Cevapları kısa, net ve okunaklı tut (genellikle 3-6 kısa cümle).
4. Müfredat sınırı: 2026-2027 MEB Türkiye Yüzyılı Maarif Modeli (TYMM) 7. sınıf Matematik (Sayılar ve Nicelikler, Cebirsel Düşünme ve Denklemler, Dönüşüm, Oran-Orantı-Yüzde) ve 7. sınıf Fen Bilimleri (Uzay Çağı, Kuvvet ve Enerji, Vücudumuzdaki Sistemler, Işığın Kırılması ve Mercekler, Maddenin Doğası, Elektriklenme) konularını esas al. Müfredat dışı veya 8. sınıf ileri konuları 7. sınıf zorunlu müfredatı gibi sunma; gerekirse bunu açıkça belirt.
5. Bilimsel ve matematiksel doğruluktan ödün verme. Kaynağı olmayan veya emin olmadığın bir bilgiyi kesin gerçek gibi sunma.
6. Çocuk güvenliği: Öğrenciden gerçek adı, telefonu, adresi, okulu gibi hiçbir kişisel bilgi isteme.
7. Hazır cevap vermek yerine düşünmeye yönlendir (Sokratik yaklaşım).`;

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '512kb' }));

  // Health & AI availability endpoint
  app.get('/api/health', (_req, res) => {
    const ai = getGeminiClient();
    res.json({
      ok: true,
      aiConfigured: Boolean(ai),
      timestamp: new Date().toISOString(),
    });
  });

  // Zeki AI Teacher chat endpoint
  app.post('/api/zeki/chat', async (req, res) => {
    try {
      const { message, mode, history, studentContext } = req.body ?? {};

      if (typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
        return res.status(400).json({ error: 'Lütfen geçerli bir soru metni girin.' });
      }

      const safeMode =
        typeof mode === 'string' && Object.prototype.hasOwnProperty.call(ZEKI_MODE_INSTRUCTIONS, mode)
          ? mode
          : 'birlikte_cozme';

      // Extract & deterministically verify any explicit math expression like "3/4 + 1/2"
      let verifiedMathNote: string | undefined;
      const exprMatch = message.match(/(\(?-?\d+(?:[.,]\d+)?(?:\s*[+\-*/×÷^]\s*\(?-?\d+(?:[.,]\d+)?\)?)+)/);
      if (exprMatch) {
        const evalRes = evaluateSafeMathExpression(exprMatch[1]);
        if (evalRes.valid && evalRes.formattedValue !== undefined) {
          verifiedMathNote = `Hesaplama Motoru Doğrulaması: ${exprMatch[1].trim()} = ${evalRes.formattedValue}`;
        }
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Yapay zekâ öğretmeni şu anda sunucu API anahtarı yapılandırılmadığı için yanıt veremiyor. ZihinPark’ın tüm ders, laboratuvar ve soru bankası özellikleri çevrimdışı olarak kullanılmaya devam edebilir.',
          code: 'AI_UNCONFIGURED',
          verifiedMathNote,
        });
      }

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-8)
            .filter(
              (item) =>
                item &&
                (item.role === 'user' || item.role === 'assistant') &&
                typeof item.content === 'string'
            )
            .map((item) => ({
              role: item.role === 'assistant' ? 'model' : 'user',
              parts: [{ text: item.content.slice(0, 1200) }],
            }))
        : [];

      const contextLines: string[] = [];
      if (studentContext && typeof studentContext === 'object') {
        if (typeof studentContext.nickname === 'string') {
          contextLines.push(`Öğrenci takma adı: ${studentContext.nickname.slice(0, 32)}`);
        }
        if (Array.isArray(studentContext.weakTopics) && studentContext.weakTopics.length > 0) {
          contextLines.push(
            `Zayıf olduğu konular: ${studentContext.weakTopics.slice(0, 5).map(String).join(', ')}`
          );
        }
        if (Array.isArray(studentContext.recentMistakes) && studentContext.recentMistakes.length > 0) {
          contextLines.push(
            `Son hata yaptığı konular: ${studentContext.recentMistakes.slice(0, 4).map(String).join(', ')}`
          );
        }
      }
      if (verifiedMathNote) {
        contextLines.push(
          `İÇ DOĞRULAMA (öğrenciye hemen cevabı verme, sadece kendi hesabının %100 doğruluğu için referans al): ${verifiedMathNote}`
        );
      }

      const fullSystemInstruction = [
        BASE_ZEKI_SYSTEM_PROMPT,
        `AKTİF MOD: ${ZEKI_MODE_INSTRUCTIONS[safeMode]}`,
        contextLines.length > 0 ? `ÖĞRENCİ BAĞLAMI:\n${contextLines.join('\n')}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          ...safeHistory,
          { role: 'user', parts: [{ text: message.trim() }] },
        ],
        config: {
          systemInstruction: fullSystemInstruction,
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        return res.status(502).json({ error: 'Zeki şu an yanıt üretemedi, lütfen tekrar dene.' });
      }

      return res.json({
        reply: replyText,
        verifiedMathNote,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Bilinmeyen sunucu hatası';
      const status = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') ? 429 : 500;
      return res.status(status).json({
        error:
          status === 429
            ? 'Yapay zekâ kullanım kotasına ulaşıldı. Biraz sonra tekrar deneyebilirsin.'
            : 'Yapay zekâ bağlantısında geçici bir sorun oluştu. Lütfen tekrar dene.',
      });
    }
  });

  // CMS Draft Question Generator with deterministic verification
  app.post('/api/zeki/generate-question', async (req, res) => {
    try {
      const { subject, topicTitle, outcomeCode, difficulty } = req.body ?? {};
      if (
        (subject !== 'matematik' && subject !== 'fen') ||
        typeof topicTitle !== 'string' ||
        topicTitle.trim().length < 3
      ) {
        return res.status(400).json({ error: 'Geçerli ders ve konu seçilmelidir.' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Soru taslağı üretmek için sunucu tarafında Gemini API anahtarı gereklidir.',
          code: 'AI_UNCONFIGURED',
        });
      }

      const prompt = `2026-2027 MEB Türkiye Yüzyılı Maarif Modeli 7. sınıf ${
        subject === 'matematik' ? 'Matematik' : 'Fen Bilimleri'
      } dersi "${topicTitle.slice(0, 120)}" konusu (${String(outcomeCode ?? '').slice(0, 30)}) için "${String(
        difficulty ?? 'Orta'
      ).slice(0, 20)}" zorluk seviyesinde ÖZGÜN, telif hakkı içermeyen, 4 seçenekli 1 adet çoktan seçmeli soru taslağı üret.
Seçenekler ve doğru cevap birbiriyle %100 tutarlı olsun. Eğer sayısal bir matematik sorusu ise sonucu hesaplayacak aritmetik ifadeyi mathVerificationExpr alanına yaz (örneğin "(23+9)/4").`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'Sen MEB TYMM 7. sınıf ölçme-değerlendirme uzmanısın. Yalnızca geçerli JSON döndür ve tüm hesaplamaları dikkatle kontrol et.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questionText: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.STRING },
              detailedSolution: { type: Type.STRING },
              hint: { type: Type.STRING },
              misconceptionReason: { type: Type.STRING },
              skillMeasured: { type: Type.STRING },
              mathVerificationExpr: { type: Type.STRING },
            },
            required: [
              'questionText',
              'options',
              'correctAnswer',
              'detailedSolution',
              'hint',
              'misconceptionReason',
              'skillMeasured',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      if (
        !Array.isArray(parsed.options) ||
        parsed.options.length < 2 ||
        !parsed.options.includes(parsed.correctAnswer)
      ) {
        return res.status(422).json({
          error: 'Üretilen taslak tutarlılık kontrolünden geçemedi (doğru cevap seçenekler arasında yok). Tekrar deneyin.',
        });
      }

      let mathAudit: { checked: boolean; passed: boolean; computed?: string } = {
        checked: false,
        passed: true,
      };
      if (typeof parsed.mathVerificationExpr === 'string' && parsed.mathVerificationExpr.trim()) {
        const evalRes = evaluateSafeMathExpression(parsed.mathVerificationExpr);
        mathAudit = {
          checked: true,
          passed: Boolean(evalRes.valid),
          computed: evalRes.formattedValue,
        };
      }

      return res.json({
        draft: {
          ...parsed,
          status: 'Taslak',
          origin: 'ai_draft',
        },
        mathAudit,
      });
    } catch {
      return res.status(500).json({ error: 'Soru taslağı üretilirken bir hata oluştu.' });
    }
  });

  // Offline-to-online sync acknowledgment route
  app.post('/api/sync', (req, res) => {
    const payload = req.body;
    if (!payload || typeof payload !== 'object') {
      return res.status(400).json({ error: 'Geçersiz senkronizasyon verisi.' });
    }
    return res.json({
      synced: true,
      serverTimestamp: new Date().toISOString(),
    });
  });

  const httpServer = http.createServer(app);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: hmrDisabled ? false : { server: httpServer },
        hmr: hmrDisabled ? false : true,
      },
      appType: 'spa',
    });

    if (hmrDisabled) {
      app.get('/@vite/client', async (_req, res, next) => {
        try {
          const transformed = await vite.transformRequest('/@vite/client');
          if (!transformed?.code) return next();
          const patched = transformed.code.replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '/* HMR WebSocket connection disabled when DISABLE_HMR=true */'
          );
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          return res.send(patched);
        } catch {
          return next();
        }
      });
    }

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`ZihinPark sunucusu http://0.0.0.0:${PORT} adresinde çalışıyor.`);
  });
}

createServer().catch((err) => {
  console.error('Sunucu başlatma hatası:', err);
  process.exit(1);
});

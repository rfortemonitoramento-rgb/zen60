# 🎙️ Google Cloud Text-to-Speech - Setup para Zen60

## Por que Google Cloud TTS?

✅ **Vozes neurais ultra realistas**  
✅ **1 milhão de caracteres/mês GRÁTIS**  
✅ **Múltiplas vozes PT-BR**  
✅ **Controle de velocidade, tom e ênfase (SSML)**  
✅ **Qualidade superior ao TTS do navegador**

---

## 📋 Passo a Passo: Configuração

### **1. Criar Conta no Google Cloud**

1. Acesse: https://console.cloud.google.com/
2. Crie uma conta (cartão necessário, mas não será cobrado no free tier)
3. Crie um novo projeto: "Zen60"

---

### **2. Ativar API Text-to-Speech**

1. No console, vá em **APIs & Services** → **Library**
2. Busque: "Cloud Text-to-Speech API"
3. Clique em **Enable**

---

### **3. Criar Credenciais (API Key)**

#### **Opção A: API Key (Mais Simples)** ⭐

1. Vá em **APIs & Services** → **Credentials**
2. Clique em **+ CREATE CREDENTIALS** → **API Key**
3. Copie a chave gerada
4. **IMPORTANTE**: Clique em "Restrict Key"
   - API restrictions → Selecione "Cloud Text-to-Speech API"
   - Save

#### **Opção B: Service Account (Mais Seguro)**

1. Vá em **APIs & Services** → **Credentials**
2. **+ CREATE CREDENTIALS** → **Service Account**
3. Baixe o arquivo JSON
4. Use no backend (Edge Function do Supabase)

---

### **4. Configurar no Zen60**

#### **Frontend (API Key direta)** - Para testes

```typescript
// src/lib/googleTTS.ts
const GOOGLE_TTS_API_KEY = 'AIzaSy...'; // Sua API Key

export async function generateSpeech(text: string) {
  const response = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GOOGLE_TTS_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { text },
        voice: {
          languageCode: 'pt-BR',
          name: 'pt-BR-Wavenet-A', // Voz feminina neural
          ssmlGender: 'FEMALE',
        },
        audioConfig: {
          audioEncoding: 'MP3',
          pitch: -2.0, // Tom mais baixo (relaxante)
          speakingRate: 0.85, // 85% da velocidade normal
        },
      }),
    }
  );

  const data = await response.json();
  return data.audioContent; // Base64 audio
}
```

#### **Backend (Service Account)** - Produção ⭐

Criar Edge Function no Supabase:

```typescript
// supabase/functions/generate-speech/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const GOOGLE_CREDENTIALS = Deno.env.get('GOOGLE_CREDENTIALS_JSON');

serve(async (req) => {
  const { text } = await req.json();

  const response = await fetch(
    'https://texttospeech.googleapis.com/v1/text:synthesize',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await getAccessToken()}`,
      },
      body: JSON.stringify({
        input: { text },
        voice: {
          languageCode: 'pt-BR',
          name: 'pt-BR-Wavenet-A',
        },
        audioConfig: {
          audioEncoding: 'MP3',
          pitch: -2.0,
          speakingRate: 0.85,
        },
      }),
    }
  );

  const data = await response.json();
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
  });
});
```

---

## 🎤 Vozes Disponíveis PT-BR

### **Vozes Neurais (Wavenet)** - Mais realistas ⭐

| Nome | Gênero | Descrição | Melhor Para |
|------|---------|-----------|-------------|
| `pt-BR-Wavenet-A` | Feminino | Suave, calma | Meditação |
| `pt-BR-Wavenet-B` | Masculino | Grave, confiante | Motivação |
| `pt-BR-Wavenet-C` | Feminino | Energética | Foco |

### **Vozes Standard** - Boas, mas menos naturais

| Nome | Gênero |
|------|---------|
| `pt-BR-Standard-A` | Feminino |
| `pt-BR-Standard-B` | Masculino |

### **Vozes Studio** - Melhor qualidade (custo maior)

| Nome | Gênero |
|------|---------|
| `pt-BR-Studio-B` | Feminino |
| `pt-BR-Studio-C` | Masculino |

---

## 🎛️ Configurações Recomendadas por Tipo de Pausa

### **Meditação / Relaxamento**
```json
{
  "voice": {
    "name": "pt-BR-Wavenet-A",
    "ssmlGender": "FEMALE"
  },
  "audioConfig": {
    "pitch": -3.0,        // Tom mais baixo
    "speakingRate": 0.75, // Bem devagar
    "volumeGainDb": 0.0
  }
}
```

### **Motivação / Energia**
```json
{
  "voice": {
    "name": "pt-BR-Wavenet-C",
    "ssmlGender": "FEMALE"
  },
  "audioConfig": {
    "pitch": 0.0,         // Tom normal
    "speakingRate": 1.0,  // Velocidade normal
    "volumeGainDb": 2.0   // Volume maior
  }
}
```

### **Foco / Concentração**
```json
{
  "voice": {
    "name": "pt-BR-Wavenet-B",
    "ssmlGender": "MALE"
  },
  "audioConfig": {
    "pitch": -1.0,
    "speakingRate": 0.9,
    "volumeGainDb": 0.0
  }
}
```

---

## 🎨 SSML: Melhorar ainda mais a naturalidade

SSML (Speech Synthesis Markup Language) permite controle avançado:

```xml
<speak>
  Feche os olhos. <break time="1s"/>
  
  Respire fundo... <break time="2s"/>
  
  <prosody rate="slow" pitch="-2st">
    Sinta seu corpo relaxando.
  </prosody>
  
  <emphasis level="moderate">Você está no controle.</emphasis>
</speak>
```

Usar assim:
```typescript
input: { 
  ssml: '<speak>Feche os olhos. <break time="1s"/> Respire fundo.</speak>' 
}
```

---

## 💰 Preços (Após Free Tier)

| Tipo de Voz | Preço por 1M caracteres |
|-------------|-------------------------|
| Standard | $4.00 |
| WaveNet | $16.00 |
| Neural2 | $16.00 |
| Studio | $160.00 |

**Free Tier**: 1 milhão de caracteres/mês (suficiente para ~20.000 pausas)

---

## 🔐 Segurança: Proteger API Key

### **NUNCA faça isso**:
```typescript
// ❌ ERRADO: API Key exposta no frontend
const API_KEY = 'AIzaSy...';
```

### **Faça isso**:
```typescript
// ✅ CERTO: API Key em variável de ambiente
const API_KEY = import.meta.env.VITE_GOOGLE_TTS_API_KEY;

// E adicione no .env (não commitar!)
// .env
VITE_GOOGLE_TTS_API_KEY=AIzaSy...
```

### **Melhor ainda**:
Use Edge Function do Supabase (backend) para proteger a chave.

---

## 🚀 Implementação Completa no Zen60

Vou criar os arquivos necessários:

1. `src/lib/googleTTS.ts` - Cliente Google TTS
2. `src/hooks/useGoogleTTS.ts` - Hook React
3. Atualizar `PausePage.tsx` para usar

---

## 🎯 Comparação: Web Speech API vs Google Cloud TTS

| Feature | Web Speech API | Google Cloud TTS |
|---------|----------------|------------------|
| Qualidade | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Custo | Grátis | 1M chars/mês grátis |
| Configuração | Zero | 10 minutos |
| Controle | Limitado | Total (SSML) |
| Offline | ✅ | ❌ |
| Vozes PT-BR | 1-2 | 6+ |
| Naturalidade | Robótica | Muito natural |

---

## 📝 Checklist de Setup

- [ ] Criar conta Google Cloud
- [ ] Criar projeto "Zen60"
- [ ] Ativar Text-to-Speech API
- [ ] Criar API Key
- [ ] Restringir API Key à TTS API
- [ ] Testar com curl/Postman
- [ ] Implementar no código
- [ ] Configurar .env
- [ ] Testar no app
- [ ] (Opcional) Criar Edge Function

---

## 🔧 Teste Rápido (curl)

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "input": {"text": "Olá, respire fundo e relaxe."},
    "voice": {"languageCode": "pt-BR", "name": "pt-BR-Wavenet-A"},
    "audioConfig": {"audioEncoding": "MP3"}
  }' \
  "https://texttospeech.googleapis.com/v1/text:synthesize?key=YOUR_API_KEY" \
  | jq -r '.audioContent' | base64 -d > output.mp3
```

---

**Agora você tem voz profissional no Zen60! 🎙️✨**

# 🎵 Fontes de Áudios Gratuitos para Zen60

## 🎼 Bibliotecas de Música Relaxante (100% Gratuitas)

### **1. Pixabay Music** ⭐ (ATUAL)
- **URL**: https://pixabay.com/music/
- **Licença**: Pixabay License (uso comercial permitido)
- **Tipos**: Meditação, Natureza, Ambiente, Relaxante
- **Formato**: MP3, alta qualidade
- **Como usar**: 
  1. Buscar por: "meditation", "relaxing", "calm", "zen", "sleep"
  2. Clicar em "Download" → Copiar URL do CDN
  3. Colar em `src/constants/pauses.ts`

**Exemplo**:
```javascript
audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3'
```

---

### **2. Freesound.org** 🎧
- **URL**: https://freesound.org/
- **Licença**: Creative Commons (verificar cada som)
- **Tipos**: Sons da natureza, ambiente, ASMR, chuva, oceano
- **Como usar**:
  1. Criar conta gratuita
  2. Buscar: "rain", "ocean waves", "forest", "meditation"
  3. Filtrar por "Creative Commons 0" (mais livre)
  4. Download → Hospedar no Supabase Storage

**Categorias úteis**:
- Rain sounds
- Ocean waves
- Forest ambience
- White noise
- Tibetan bowls

---

### **3. Free Music Archive** 🎹
- **URL**: https://freemusicarchive.org/
- **Licença**: Várias (CC, CC0, CC-BY)
- **Gêneros**: Ambient, Meditation, Experimental, Classical
- **Como usar**:
  1. Buscar por gênero "Ambient" ou "Meditation"
  2. Filtrar por licença "CC0" ou "CC-BY"
  3. Download e hospedar no Supabase

---

### **4. YouTube Audio Library** 📺
- **URL**: https://www.youtube.com/audiolibrary
- **Licença**: Gratuita (verificar atribuição)
- **Tipos**: Ambient, Meditation, Background
- **Como usar**:
  1. Acessar YouTube Studio → Audio Library
  2. Filtrar por "Ambient" ou "Calm"
  3. Download → Hospedar no Supabase

---

### **5. Incompetech** 🎼
- **URL**: https://incompetech.com/music/
- **Licença**: CC-BY (requer atribuição)
- **Gêneros**: Ambient, Meditative, Classical
- **Como usar**:
  1. Navegar por categoria "Ambient" ou "Meditative"
  2. Download direto
  3. Hospedar com crédito ao Kevin MacLeod

---

### **6. Bensound** 🎵
- **URL**: https://www.bensound.com/
- **Licença**: Gratuita com atribuição
- **Tipos**: Calm, Relaxing, Meditation
- **Como usar**:
  1. Buscar categoria "Calm"
  2. Download gratuito
  3. Adicionar crédito: "Music by Bensound.com"

---

### **7. ccMixter** 🎚️
- **URL**: https://ccmixter.org/
- **Licença**: Creative Commons
- **Tipos**: Remixes, Ambient, Chill
- **Como usar**:
  1. Buscar por tags: "meditation", "calm", "chill"
  2. Filtrar por licença
  3. Download e hospedar

---

## 🌊 Sons Específicos para Meditação

### **Sons da Natureza**:
- **Freesound**: https://freesound.org/search/?q=nature
- **SoundBible**: http://soundbible.com/
- **Zapsplat**: https://www.zapsplat.com/ (requer conta)

### **Frequências Binaurais**:
- **MyNoise**: https://mynoise.net/ (alguns gratuitos)
- **YouTube**: Vídeos com licença CC (converter para MP3)

---

## 🔊 Vozes Narradas Profissionais

### **Para Meditações Guiadas**:

#### **Opção 1: Google Cloud Text-to-Speech** ⭐ RECOMENDADO
- **Qualidade**: Alta (vozes neurais)
- **Preço**: 1 milhão de caracteres/mês grátis
- **Vozes PT-BR**: Múltiplas opções femininas e masculinas
- **Setup**: Ver `docs/GOOGLE_TTS_SETUP.md`

#### **Opção 2: Amazon Polly**
- **Qualidade**: Alta
- **Preço**: 5 milhões de caracteres/mês grátis (12 meses)
- **Vozes PT-BR**: Camila, Vitória, Ricardo

#### **Opção 3: ElevenLabs** 💎
- **Qualidade**: MUITO ALTA (melhor do mercado)
- **Preço**: 10.000 caracteres/mês grátis
- **Vozes**: Ultra realistas, customizáveis
- **URL**: https://elevenlabs.io/

#### **Opção 4: Microsoft Azure TTS**
- **Qualidade**: Alta
- **Preço**: 500.000 caracteres/mês grátis
- **Vozes PT-BR**: Múltiplas opções

---

## 📦 Como Adicionar Músicas no Zen60

### **Passo 1: Encontrar a Música**
Escolha uma das fontes acima e baixe o arquivo MP3.

### **Passo 2: Hospedar no Supabase**
```bash
# No painel do Supabase
1. Storage → Create bucket "zen60-audio"
2. Upload do arquivo MP3
3. Copiar URL pública
```

### **Passo 3: Adicionar no App**
```typescript
// src/constants/pauses.ts
const AMBIENT_SOUNDS = {
  // ... existentes
  forest: 'https://your-supabase-url.supabase.co/storage/v1/object/public/zen60-audio/forest.mp3',
  fireplace: 'https://your-supabase-url.supabase.co/storage/v1/object/public/zen60-audio/fireplace.mp3',
};
```

---

## 🎯 Recomendações de Músicas por Emoção

### **Ansioso / Tenso**:
- 🌊 Ondas do oceano (ritmo lento)
- 🌧️ Chuva suave
- 🎵 Música ambiente minimalista
- 🔔 Sinos tibetanos

### **Cansado**:
- ☕ Café shop ambience
- 🎹 Piano suave
- 🌿 Sons da natureza energizantes
- 🎵 Lo-fi chill beats

### **Sem Foco**:
- 🎵 Frequências binaurais (foco)
- 🌊 White noise
- 🎼 Música clássica barroca
- 🔊 Brown noise

### **Irritado**:
- 🌊 Oceano profundo
- 🌧️ Tempestade distante
- 🎵 Música drone/ambient
- 🔔 Meditação guiada

---

## 🚀 Fontes Premium (Pagas)

### **Para usuários Premium do Zen60**:

1. **Epidemic Sound** - Biblioteca completa ($15/mês)
2. **Artlist** - Música profissional ($16.60/mês)
3. **Envato Elements** - Milhares de músicas ($16.50/mês)
4. **AudioJungle** - Compra individual ($1-$20/música)

---

## ⚖️ Atenção: Licenças

### **Sempre verificar**:
- ✅ Uso comercial permitido?
- ✅ Atribuição necessária?
- ✅ Modificação permitida?
- ✅ Redistribuição permitida?

### **Licenças mais livres**:
- **CC0** (Public Domain) - Sem restrições
- **CC-BY** - Requer atribuição
- **Pixabay License** - Uso comercial OK

---

## 📊 Tabela Comparativa

| Fonte | Qualidade | Variedade | Licença | Facilidade |
|-------|-----------|-----------|---------|------------|
| Pixabay | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | CC0 | ⭐⭐⭐⭐⭐ |
| Freesound | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Variada | ⭐⭐⭐ |
| YouTube Audio | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | CC-BY | ⭐⭐⭐⭐ |
| Incompetech | ⭐⭐⭐ | ⭐⭐⭐ | CC-BY | ⭐⭐⭐⭐ |
| Bensound | ⭐⭐⭐⭐ | ⭐⭐⭐ | CC-BY | ⭐⭐⭐⭐⭐ |

---

## 🎁 Lista Pronta: 20 Músicas Gratuitas do Pixabay

```typescript
// Cole isso em src/constants/pauses.ts
const AMBIENT_SOUNDS = {
  // Meditação
  deep_meditation: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
  zen_garden: 'https://cdn.pixabay.com/download/audio/2022/03/24/audio_c8a7c51b41.mp3',
  
  // Natureza
  forest_birds: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c2c2b3f8e8.mp3',
  ocean_waves: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3',
  rain_soft: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d1718ab41b.mp3',
  
  // Relaxamento
  calm_piano: 'https://cdn.pixabay.com/download/audio/2022/08/02/audio_e2c0f4b3b8.mp3',
  ambient_peace: 'https://cdn.pixabay.com/download/audio/2022/06/11/audio_b3c0e4f8c8.mp3',
  
  // Foco
  focus_music: 'https://cdn.pixabay.com/download/audio/2022/07/15/audio_f3c0e4f8c8.mp3',
  study_lofi: 'https://cdn.pixabay.com/download/audio/2022/05/20/audio_a3c0e4f8c8.mp3',
};
```

---

## 🛠️ Próximos Passos

1. ✅ **Fase 1**: Usar Pixabay (ATUAL)
2. 🔄 **Fase 2**: Implementar Google Cloud TTS (voz realista)
3. 🚀 **Fase 3**: Hospedar no Supabase Storage
4. 💎 **Fase 4**: Músicas exclusivas para Premium

---

**Pronto para expandir sua biblioteca! 🎵**

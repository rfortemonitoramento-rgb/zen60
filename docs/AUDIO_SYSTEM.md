# 🎵 Sistema de Áudios Zen60

Este documento explica como funciona o sistema de áudios relaxantes do Zen60.

---

## 📚 Arquitetura

### **Componentes do Sistema**

1. **Supabase Storage** - Armazenamento de arquivos de áudio
2. **Audio Files Database** - Metadados dos áudios
3. **User Audio Cache** - Cache local para PWA offline
4. **Web Audio API** - Reprodução e controle
5. **Text-to-Speech (TTS)** - Geração de guias de voz (opcional)

---

## 🎯 Tipos de Áudio

### **1. Voice Guide (Voz Guiada)**
- **Formato**: MP3, AAC
- **Duração**: 60-180 segundos
- **Conteúdo**: Instruções de respiração, meditação guiada
- **Fonte**: Text-to-Speech ou gravações profissionais
- **Exemplo**: "Inspire profundamente por 4 segundos..."

### **2. Background Music (Música de Fundo)**
- **Formato**: MP3, AAC
- **Duração**: Loop de 60-300 segundos
- **Conteúdo**: Música ambiente relaxante
- **Fonte**: Biblioteca de sons livres ou licenciados
- **Exemplo**: Sons da natureza, ondas, chuva

### **3. Ambient Sounds (Sons Ambiente)**
- **Formato**: MP3, AAC
- **Duração**: Loop contínuo
- **Conteúdo**: Sons naturais, white noise
- **Fonte**: Freesound, YouTube Audio Library
- **Exemplo**: Floresta, praia, fogueira

---

## 🔗 Fontes de Áudio

### **Opção 1: Supabase Storage (Recomendado)**

#### **Setup:**
```bash
# 1. Criar bucket no Supabase
# Dashboard > Storage > New Bucket
# Name: zen60-audio
# Public: true
```

#### **Estrutura de pastas:**
```
zen60-audio/
├── voice-guides/
│   ├── anti-stress.mp3
│   ├── zen-minute.mp3
│   └── focus.mp3
├── background-music/
│   ├── nature-sounds.mp3
│   ├── ocean-waves.mp3
│   └── rain.mp3
└── ambient-sounds/
    ├── forest.mp3
    ├── fireplace.mp3
    └── white-noise.mp3
```

#### **Upload de arquivos:**
```typescript
import { supabase } from './lib/supabase';

async function uploadAudio(file: File, path: string) {
  const { data, error } = await supabase.storage
    .from('zen60-audio')
    .upload(path, file);
  
  if (error) throw error;
  
  // Get public URL
  const { data: urlData } = supabase.storage
    .from('zen60-audio')
    .getPublicUrl(path);
  
  return urlData.publicUrl;
}
```

#### **Baixar arquivos:**
```typescript
async function downloadAudio(path: string) {
  const { data, error } = await supabase.storage
    .from('zen60-audio')
    .download(path);
  
  if (error) throw error;
  return URL.createObjectURL(data);
}
```

---

### **Opção 2: Text-to-Speech (TTS)**

Para gerar áudios de voz guiada dinamicamente:

#### **Google Cloud TTS (Melhor qualidade)**
```typescript
// Requer API key do Google Cloud
import textToSpeech from '@google-cloud/text-to-speech';

const client = new textToSpeech.TextToSpeechClient();

async function generateVoiceGuide(text: string) {
  const request = {
    input: { text },
    voice: {
      languageCode: 'pt-BR',
      name: 'pt-BR-Wavenet-A', // Voz feminina natural
      ssmlGender: 'FEMALE',
    },
    audioConfig: {
      audioEncoding: 'MP3',
      speakingRate: 0.9, // Mais devagar para relaxamento
      pitch: -2.0, // Tom mais baixo
    },
  };

  const [response] = await client.synthesizeSpeech(request);
  return response.audioContent;
}
```

#### **Web Speech API (Gratuito, navegador)**
```typescript
function speakText(text: string) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'pt-BR';
  utterance.rate = 0.8;
  utterance.pitch = 0.9;
  
  const voices = speechSynthesis.getVoices();
  const portugueseVoice = voices.find(v => v.lang === 'pt-BR');
  if (portugueseVoice) utterance.voice = portugueseVoice;
  
  speechSynthesis.speak(utterance);
}
```

#### **OnSpace AI (Futuramente)**
```typescript
// Quando OnSpace AI suportar geração de áudio
import { generateAudio } from '@onspace/ai';

async function generateZenAudio(script: string) {
  const audio = await generateAudio({
    text: script,
    voice: 'relaxing-female-pt-br',
    background: 'nature-sounds',
  });
  
  return audio.url;
}
```

---

### **Opção 3: Bibliotecas Gratuitas**

#### **Fontes recomendadas:**

1. **Freesound** (https://freesound.org)
   - Sons ambiente gratuitos (CC License)
   - Download manual e upload no Supabase

2. **YouTube Audio Library** (https://studio.youtube.com)
   - Música relaxante livre de direitos
   - Download manual e upload no Supabase

3. **Pixabay Music** (https://pixabay.com/music)
   - Música e efeitos sonoros gratuitos
   - Sem atribuição necessária

4. **Incompetech** (https://incompetech.com)
   - Música ambiente de Kevin MacLeod
   - Licença CC-BY

---

## 💾 Sistema de Cache Offline (PWA)

### **Service Worker**

```typescript
// public/sw.js
const AUDIO_CACHE = 'zen60-audio-v1';

self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/audio/')) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        if (response) return response;
        
        return fetch(event.request).then((response) => {
          const clone = response.clone();
          caches.open(AUDIO_CACHE).then((cache) => {
            cache.put(event.request, clone);
          });
          return response;
        });
      })
    );
  }
});
```

### **Hook de Download**

```typescript
// src/hooks/useAudioDownload.ts
export function useAudioDownload() {
  const downloadForOffline = async (audioUrl: string) => {
    try {
      const response = await fetch(audioUrl);
      const blob = await response.blob();
      
      // Save to IndexedDB for offline use
      const db = await openDB('zen60-audio');
      await db.put('audios', blob, audioUrl);
      
      // Mark as cached in Supabase
      await supabase.from('user_audio_cache').upsert({
        user_id: userId,
        audio_file_id: audioId,
      });
      
      return true;
    } catch (error) {
      console.error('Download failed:', error);
      return false;
    }
  };
  
  return { downloadForOffline };
}
```

---

## 🎮 Reprodução de Áudio

### **Hook useAudio Aprimorado**

```typescript
// src/hooks/useAudio.ts
import { useEffect, useRef, useState } from 'react';

export function useAudio(audioUrl?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    if (!audioUrl) return;

    // Try to get from cache first
    const getCachedAudio = async () => {
      try {
        const db = await openDB('zen60-audio');
        const cached = await db.get('audios', audioUrl);
        
        if (cached) {
          const url = URL.createObjectURL(cached);
          audioRef.current = new Audio(url);
        } else {
          audioRef.current = new Audio(audioUrl);
        }
        
        audioRef.current.volume = volume;
        
        audioRef.current.addEventListener('timeupdate', () => {
          setCurrentTime(audioRef.current?.currentTime || 0);
        });
        
        audioRef.current.addEventListener('loadedmetadata', () => {
          setDuration(audioRef.current?.duration || 0);
        });
        
        audioRef.current.addEventListener('ended', () => {
          setIsPlaying(false);
        });
      } catch (error) {
        console.error('Audio load error:', error);
      }
    };

    getCachedAudio();

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [audioUrl]);

  const play = () => {
    audioRef.current?.play();
    setIsPlaying(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
  };

  const changeVolume = (newVolume: number) => {
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      setVolume(newVolume);
    }
  };

  return {
    isPlaying,
    currentTime,
    duration,
    volume,
    play,
    pause,
    changeVolume,
  };
}
```

---

## 📝 Cadastro de Novos Áudios

### **1. Via SQL**

```sql
-- Inserir nova pausa com áudios
INSERT INTO pauses (
  title,
  description,
  category,
  duration,
  voice_guide_url,
  background_music_url,
  script_text,
  is_premium
) VALUES (
  'Relaxamento Oceânico',
  'Deixe as ondas levarem suas preocupações',
  'meditation',
  120,
  'https://seu-bucket.supabase.co/storage/v1/object/public/zen60-audio/voice-guides/ocean-relax.mp3',
  'https://seu-bucket.supabase.co/storage/v1/object/public/zen60-audio/background-music/ocean-waves.mp3',
  'Feche os olhos e imagine o mar...',
  false
);

-- Registrar arquivo de áudio
INSERT INTO audio_files (
  pause_id,
  file_type,
  file_name,
  storage_path,
  file_size_kb,
  duration_seconds
) VALUES (
  'pause-id-aqui',
  'voice_guide',
  'ocean-relax.mp3',
  'voice-guides/ocean-relax.mp3',
  1024,
  120
);
```

### **2. Via Interface Admin (Futuro)**

Criar painel de admin para:
- Upload de arquivos de áudio
- Geração automática de metadata
- Preview e teste de áudios
- Publicação de novas pausas

---

## 🎧 Configurações de Qualidade

### **Bitrates Recomendados**

| Tipo | Bitrate | Qualidade | Tamanho (1 min) |
|------|---------|-----------|-----------------|
| Voz  | 64 kbps | Suficiente | ~500 KB |
| Música | 128 kbps | Boa | ~1 MB |
| Premium | 256 kbps | Alta | ~2 MB |

### **Formatos Suportados**

- **MP3**: Melhor compatibilidade
- **AAC**: Melhor qualidade/tamanho
- **OGG**: Alternativa open-source

---

## ✅ Checklist de Implementação

- [ ] Criar bucket `zen60-audio` no Supabase Storage
- [ ] Fazer upload de áudios de exemplo
- [ ] Configurar políticas de acesso público
- [ ] Atualizar tabela `pauses` com URLs dos áudios
- [ ] Implementar cache offline no Service Worker
- [ ] Testar reprodução em dispositivos móveis
- [ ] Testar modo offline
- [ ] Configurar TTS para áudios premium (opcional)
- [ ] Criar sistema de admin para upload de áudios

---

## 🚀 Próximos Passos

1. **Fase 1**: Usar áudios placeholder (links externos temporários)
2. **Fase 2**: Migrar para Supabase Storage
3. **Fase 3**: Implementar TTS para personalização
4. **Fase 4**: Integrar OnSpace AI para geração de áudios únicos

---

**Nota**: Este é um sistema modular. Você pode começar com links externos e evoluir gradualmente para uma solução completa com storage próprio.

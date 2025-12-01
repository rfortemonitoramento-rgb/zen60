# 🎵 Como Funciona o Sistema de Áudios do Zen60

## ✅ Sistema Atual (FUNCIONANDO)

### **1. Música de Fundo Relaxante**
- **Fonte**: Pixabay (biblioteca gratuita de áudios)
- **Formato**: MP3 via CDN
- **Funcionamento**: 
  - Cada pausa tem uma música ambiente diferente (natureza, oceano, chuva, etc.)
  - Reproduz automaticamente quando você inicia a pausa
  - Botão "Música: ON/OFF" para controlar

**URLs usadas**:
```javascript
const AMBIENT_SOUNDS = {
  nature: 'https://cdn.pixabay.com/download/audio/...',
  ocean: 'https://cdn.pixabay.com/download/audio/...',
  rain: 'https://cdn.pixabay.com/download/audio/...',
  meditation: 'https://cdn.pixabay.com/download/audio/...',
  calm: 'https://cdn.pixabay.com/download/audio/...',
};
```

### **2. Guia de Voz (Text-to-Speech)**
- **Tecnologia**: Web Speech API (nativo do navegador)
- **Funcionamento**:
  - Converte o texto das instruções em voz
  - Voz feminina em português (PT-BR)
  - Tom mais baixo e velocidade reduzida para relaxamento
  - Botão "Voz: ON/OFF" para ativar/desativar

**Como funciona**:
```typescript
const { speak } = useTextToSpeech({
  rate: 0.75,  // 75% da velocidade normal
  pitch: 0.85, // Tom mais baixo
  volume: 0.9, // Volume alto
});

// Quando a pausa inicia
speak(pause.textContent); // Narra todo o texto
```

---

## 🎮 Como Usar

### **Durante uma Pausa**:

1. **Clique em "Fazer meu Minuto Agora"**
2. **Ative os controles que preferir**:
   - 🎵 **Música: ON** → Música relaxante de fundo
   - 🎙️ **Voz: ON** → Narração das instruções
   - 📖 **Mostrar texto** → Ler visualmente
3. **Clique em "Iniciar"**
4. **Relaxe e aproveite!**

### **Combinações Possíveis**:
- ✅ Música + Voz (experiência completa)
- ✅ Só Música (modo silencioso)
- ✅ Só Voz (foco na narração)
- ✅ Só Texto (modo totalmente silencioso)

---

## 🔧 Detalhes Técnicos

### **Hook: `useTextToSpeech`**
```typescript
// src/hooks/useTextToSpeech.ts
export const useTextToSpeech = (options) => {
  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.75; // Mais devagar
    utterance.pitch = 0.85; // Tom mais baixo
    utterance.lang = 'pt-BR'; // Português
    
    window.speechSynthesis.speak(utterance);
  };
  
  return { speak, cancel, isSpeaking };
};
```

### **Hook: `useAudio`**
```typescript
// src/hooks/useAudio.ts
export const useAudio = (url?: string) => {
  const audioRef = useRef(new Audio(url));
  
  const play = () => audioRef.current.play();
  const pause = () => audioRef.current.pause();
  
  return { play, pause, isPlaying, toggleMute };
};
```

---

## 🚀 Próximos Passos (Futuro)

### **Fase 2: Supabase Storage**
Migrar áudios para seu próprio storage:
1. Criar bucket `zen60-audio` no Supabase
2. Fazer upload de arquivos MP3 profissionais
3. Atualizar URLs em `pauses.ts`

### **Fase 3: Áudios Premium**
- Gravações profissionais de meditação guiada
- Músicas exclusivas para membros VIP
- Sons binaurais para foco profundo

### **Fase 4: OnSpace AI**
Quando disponível, gerar áudios personalizados:
```typescript
const audio = await generateAudio({
  text: pause.textContent,
  voice: 'relaxing-female-pt-br',
  background: 'ocean-waves',
});
```

---

## 🐛 Troubleshooting

### **Voz não funciona?**
- ✅ Verifique se o navegador suporta (Chrome, Edge, Safari funcionam)
- ✅ Confira se o idioma PT-BR está instalado no sistema
- ✅ Teste em outro navegador

### **Música não toca?**
- ✅ Verifique conexão com internet (URLs externas)
- ✅ Veja se o botão "Música: ON" está ativado
- ✅ Confira volume do dispositivo

### **PWA Offline**
Para funcionar offline:
1. Baixe os áudios via Service Worker
2. Armazene no IndexedDB
3. Use cache-first strategy

---

## 📊 Estatísticas de Uso

| Recurso | Tamanho | Latência |
|---------|---------|----------|
| Música de fundo | ~2MB/min | ~500ms |
| Voz TTS | 0 bytes | Instantâneo |
| Texto visual | ~1KB | Instantâneo |

---

## 💡 Dicas de Implementação

### **Adicionar novo áudio**:
```typescript
// src/constants/pauses.ts
const AMBIENT_SOUNDS = {
  // ... existentes
  fireplace: 'https://cdn.pixabay.com/download/audio/XXX.mp3',
};

// Adicionar em uma pausa
{
  id: '6',
  title: 'Noite Tranquila',
  audioUrl: AMBIENT_SOUNDS.fireplace,
  // ...
}
```

### **Customizar voz**:
```typescript
const { speak } = useTextToSpeech({
  rate: 0.6,  // Mais devagar
  pitch: 0.7, // Tom mais grave
  volume: 1.0, // Volume máximo
});
```

---

## ✨ Recursos Atuais

✅ Música de fundo relaxante (5 variações)  
✅ Text-to-Speech em português  
✅ Controles independentes (música/voz/texto)  
✅ Interface intuitiva  
✅ Funciona em mobile  
✅ Sem necessidade de backend  

---

**Pronto para usar! Basta testar uma pausa agora 🧘‍♀️**

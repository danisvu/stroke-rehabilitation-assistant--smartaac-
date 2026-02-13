
import { GoogleGenAI, Modality } from "@google/genai";

// Use the environment variable as per instructions
const API_KEY = process.env.API_KEY || '';

/**
 * Decodes a base64 string to a Uint8Array.
 */
function decodeBase64(base64: string): Uint8Array {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

/**
 * Decodes raw PCM audio data into an AudioBuffer.
 */
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

/**
 * Helper to get the best available Vietnamese voice.
 * Prefers "Google" voices if available, otherwise any voice with 'vi' lang.
 */
function getVietnameseVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  // Filter for Vietnamese voices
  const viVoices = voices.filter(voice => voice.lang.includes('vi'));
  
  if (viVoices.length === 0) return null;

  // Prefer Google's voice if available (usually higher quality)
  const googleVoice = viVoices.find(voice => voice.name.includes("Google") || voice.name.includes("Vietnam"));
  return googleVoice || viVoices[0];
}

export async function speakText(text: string) {
  // Check for placeholder or empty key
  if (!API_KEY || API_KEY === 'PLACEHOLDER_API_KEY') {
    console.warn("API Key missing or invalid. Using native TTS.");
    speakNative(text);
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp", 
      // Simplified prompt - let the model infer language from text or explicit instruction
      contents: [{ parts: [{ text: `Read this text clearly in Vietnamese: "${text}"` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, 
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data returned from Gemini");

    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const audioData = decodeBase64(base64Audio);
    const audioBuffer = await decodeAudioData(audioData, audioCtx, 24000, 1);

    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);
    source.start();
  } catch (error) {
    console.error("Gemini TTS Error:", error);
    speakNative(text);
  }
}

function speakNative(text: string) {
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'vi-VN';
  
  // Attempt to set a specific voice
  const voice = getVietnameseVoice();
  if (voice) {
    utterance.voice = voice;
    console.log("Using voice:", voice.name);
  } else {
    console.warn("No specific Vietnamese voice found. Using default.");
  }

  window.speechSynthesis.speak(utterance);
}

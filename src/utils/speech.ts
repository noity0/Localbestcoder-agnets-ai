/**
 * Web Speech API and Audio playback helper
 */

// Global audio element for playing TTS
let currentAudio: HTMLAudioElement | null = null;

export function playAudioUrl(url: string, onEnded?: () => void): HTMLAudioElement {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }

  const audio = new Audio(url);
  currentAudio = audio;

  audio.onended = () => {
    currentAudio = null;
    if (onEnded) onEnded();
  };

  audio.onerror = () => {
    currentAudio = null;
    if (onEnded) onEnded();
  };

  audio.play().catch((err) => {
    console.warn('Audio play prevented or failed:', err);
    if (onEnded) onEnded();
  });

  return audio;
}

export function stopCurrentAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakBrowserTTS(text: string, onEnd?: () => void) {
  stopCurrentAudio();
  if (!('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text.slice(0, 500));
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Speech Recognition Wrapper (Web Speech API)
 */
export class SpeechListener {
  private recognition: any = null;
  private isListening = false;
  private onResultCallback: (text: string) => void = () => {};
  private onEndCallback: () => void = () => {};

  constructor() {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        this.onResultCallback(transcript);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.onEndCallback();
      };

      this.recognition.onerror = (e: any) => {
        console.warn('Speech recognition error:', e);
        this.isListening = false;
        this.onEndCallback();
      };
    }
  }

  public isSupported(): boolean {
    return Boolean(this.recognition);
  }

  public start(onResult: (text: string) => void, onEnd: () => void) {
    if (!this.recognition || this.isListening) return;
    this.onResultCallback = onResult;
    this.onEndCallback = onEnd;
    this.isListening = true;
    try {
      this.recognition.start();
    } catch (e) {
      console.warn('Could not start recognition:', e);
      this.isListening = false;
    }
  }

  public stop() {
    if (!this.recognition || !this.isListening) return;
    this.isListening = false;
    try {
      this.recognition.stop();
    } catch (e) {
      // ignore
    }
  }
}

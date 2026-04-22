'use client';

import { useEffect, useRef, useState } from 'react';

// Extend Window interface for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface UseSpeechRecognitionProps {
  onResult: (transcript: string) => void;
  onError?: (error: any) => void;
  continuous?: boolean;
  interimResults?: boolean;
  lang?: string;
}

export default function useSpeechRecognition({
  onResult,
  onError,
  continuous = true,
  interimResults = false,
  lang = 'en-US',
}: UseSpeechRecognitionProps) {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');
  const currentLangRef = useRef(lang);

  useEffect(() => {
    // Check if browser supports Speech Recognition
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.error('Speech Recognition not supported in this browser');
      return;
    }

    // Initialize recognition
    const recognition = new SpeechRecognition();
    recognition.continuous = continuous;
    recognition.interimResults = interimResults;
    recognition.lang = lang;
    recognition.maxAlternatives = 1;
    currentLangRef.current = lang;

    console.log('🌍 Speech recognition initialized with language:', lang);

    recognition.onstart = () => {
      console.log('🎤 Speech recognition started');
      setIsListening(true);
      finalTranscriptRef.current = '';
    };

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      // Log interim results for debugging
      if (interimTranscript) {
        console.log('🎙️ Interim transcript:', interimTranscript);
      }

      // Only process final results
      if (finalTranscript) {
        finalTranscriptRef.current += finalTranscript;
        console.log('✅ Final transcript:', finalTranscriptRef.current.trim());
        
        // Call onResult with the accumulated transcript
        const trimmedTranscript = finalTranscriptRef.current.trim();
        if (trimmedTranscript) {
          onResult(trimmedTranscript);
        }
        finalTranscriptRef.current = '';
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      
      // Handle different error types
      if (event.error === 'not-allowed') {
        console.error('Microphone permission denied');
        setIsListening(false);
        onError?.(event.error);
      } else if (event.error === 'no-speech') {
        console.log('No speech detected, will auto-restart...');
        // Don't call onError for no-speech as it's normal, will auto-restart via onend
      } else if (event.error === 'aborted') {
        console.log('Speech recognition aborted');
        // Don't set isListening to false, let onend handle it
      } else if (event.error === 'audio-capture') {
        console.error('Audio capture error');
        setIsListening(false);
        onError?.(event.error);
      } else {
        console.log('Other error, will attempt to continue:', event.error);
        // Don't stop for other errors, let it auto-restart
      }
    };

    recognition.onend = () => {
      console.log('🎤 Speech recognition ended, isListening:', isListening);
      setIsListening(false);
      
      // Auto-restart if it was supposed to be listening (continuous mode)
      if (continuous && recognitionRef.current) {
        console.log('🔄 Auto-restarting speech recognition...');
        setTimeout(() => {
          try {
            if (recognitionRef.current) {
              finalTranscriptRef.current = '';
              recognitionRef.current.start();
              console.log('✅ Speech recognition auto-restarted');
            }
          } catch (error) {
            console.log('⚠️ Could not auto-restart:', error);
          }
        }, 100);
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, [continuous, interimResults, lang, onResult, onError]);

  const startListening = () => {
    if (!recognitionRef.current) {
      console.log('⚠️ Recognition not initialized');
      return;
    }

    console.log('🎤 startListening called, current isListening:', isListening);

    // Force stop if already listening
    if (isListening) {
      console.log('⚠️ Recognition already listening, forcing restart...');
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.log('Could not stop:', e);
      }
      // Wait a bit then start
      setTimeout(() => {
        try {
          finalTranscriptRef.current = '';
          recognitionRef.current.start();
          console.log('🎤 Recognition force restarted');
        } catch (error) {
          console.error('❌ Error force restarting:', error);
        }
      }, 200);
      return;
    }

    try {
      finalTranscriptRef.current = '';
      recognitionRef.current.start();
      console.log('🎤 Starting speech recognition... Please speak now!');
    } catch (error: any) {
      console.error('❌ Error starting recognition:', error);
      // If recognition is already running, stop and restart
      if (error.name === 'InvalidStateError') {
        console.log('🔄 Recognition in invalid state, restarting...');
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignore stop errors
        }
        setTimeout(() => {
          try {
            finalTranscriptRef.current = '';
            recognitionRef.current.start();
            console.log('🎤 Recognition restarted successfully. Please speak now!');
          } catch (retryError) {
            console.error('❌ Retry error:', retryError);
          }
        }, 200);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        console.log('🛑 Stopping speech recognition...');
        recognitionRef.current.stop();
        setIsListening(false); // Force state update
      } catch (error) {
        console.error('❌ Error stopping recognition:', error);
        setIsListening(false); // Force state update even on error
      }
    }
  };

  return {
    isListening,
    startListening,
    stopListening,
  };
}

export function speakGerman(text, reportError) {
  const synthesis = window.speechSynthesis;
  if (!synthesis || !window.SpeechSynthesisUtterance) {
    reportError('German audio is unavailable in this browser.');
    return;
  }

  const voices = synthesis.getVoices();
  const germanVoice = voices.find(voice => /^de[-_]DE$/i.test(voice.lang))
    ?? voices.find(voice => /^de(?:[-_]|$)/i.test(voice.lang));

  reportError('');
  if (synthesis.speaking || synthesis.pending) synthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(text);
  // Some browsers can speak German even when their voice list omits it.
  utterance.lang = germanVoice?.lang.replace('_', '-') ?? 'de-DE';
  if (germanVoice) utterance.voice = germanVoice;
  utterance.rate = .85;
  utterance.onerror = event => {
    if (event.error !== 'canceled' && event.error !== 'interrupted') {
      reportError('Couldn’t play German audio. Check your device’s speech settings.');
    }
  };
  synthesis.speak(utterance);
}

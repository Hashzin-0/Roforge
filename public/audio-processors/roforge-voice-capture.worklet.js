/* global AudioWorkletProcessor, registerProcessor, sampleRate */
/* Converts browser microphone float frames to Gemini Live mono PCM16/16kHz.
 * Audio never leaves the page except over the authenticated Live WebSocket. */
class RoforgeCapture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.phase = 0;
    this.samples = [];
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;
    const ratio = 16000 / sampleRate;
    for (let i = 0; i < channel.length; i++) {
      this.phase += ratio;
      if (this.phase < 1) continue;
      this.phase -= 1;
      const sample = Math.max(-1, Math.min(1, channel[i]));
      this.samples.push(sample < 0 ? Math.round(sample * 32768) : Math.round(sample * 32767));
      if (this.samples.length >= 640) {
        const pcm = new Int16Array(this.samples);
        this.samples = [];
        this.port.postMessage(pcm.buffer, [pcm.buffer]);
      }
    }
    return true;
  }
}
registerProcessor("roforge-voice-capture", RoforgeCapture);

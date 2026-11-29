
import json
import os
import struct
import subprocess
import wave

AUDIO_FILE = "public/Vta_VID_20261127_023817_640.aac"
TEMP_WAV = "/tmp/voiceover_analysis.wav"
OUTPUT_FILE = "src/lipsync-data.json"

os.makedirs("src", exist_ok=True)

subprocess.run([
    "ffmpeg", "-y",
    "-i", AUDIO_FILE,
    "-ac", "1",
    "-ar", "16000",
    "-sample_fmt", "s16",
    TEMP_WAV,
], check=True, stdout=subprocess.DEVNULL,
   stderr=subprocess.DEVNULL)

with wave.open(TEMP_WAV, "rb") as audio:
    sample_rate = audio.getframerate()
    raw_audio = audio.readframes(audio.getnframes())

samples = struct.unpack(
    "<" + "h" * (len(raw_audio) // 2),
    raw_audio
)

window_size = sample_rate // 30
envelope = []

for start in range(0, len(samples), window_size):
    chunk = samples[start:start + window_size]
    if not chunk:
        continue

    rms = (sum(s * s for s in chunk) / len(chunk)) ** 0.5
    envelope.append(round(min(rms / 12000, 1), 4))

peak = max(envelope, default=0)

if peak > 0:
    envelope = [
        round(min(value / peak, 1), 4)
        for value in envelope
    ]

with open(OUTPUT_FILE, "w") as output:
    json.dump({
        "fps": 30,
        "durationFrames": len(envelope),
        "envelope": envelope,
    }, output)

print("Audio analysis completed")
print("Frames:", len(envelope))

import librosa
import os
import json

folder = "songs"
features = {}

for filename in os.listdir(folder):
    if filename.endswith(".mp3"):
        print(f"Processing:{filename}")
        path = os.path.join(folder, filename)
        y, sr = librosa.load(path, sr=None)
        tempo, _ = librosa.beat.beat_track(y=y, sr=sr)
        energy = sum(abs(y)) / len(y)
        zcr = sum(librosa.feature.zero_crossing_rate(y)[0]) / len(y)
        spec_centroid = sum(librosa.feature.spectral_centroid(y=y, sr=sr)[0]) / len(y)

        title = filename.replace(".mp3", "")
        features[title] = [float(tempo),float(energy),float(zcr),float(spec_centroid)]

with open("features.json", "w") as f:
    json.dump(features, f, indent=2)
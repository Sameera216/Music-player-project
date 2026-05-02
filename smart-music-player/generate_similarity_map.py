import json
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

with open("features.json") as f:
    data = json.load(f)

titles = list(data.keys())
vectors = [data[title] for title in titles]
similarity_map = {}

for i, title in enumerate(titles):
    sims = cosine_similarity([vectors[i]], vectors)[0]
    paired = list(zip(titles, sims))
    paired = [p for p in paired if p[0] != title]
    top_matches = sorted(paired, key=lambda x: x[1], reverse=True)[:5]
    similarity_map[title] = [p[0] for p in top_matches]

with open("similarity_map.json", "w") as f:
    json.dump(similarity_map, f, indent=2)
import json
import os

import nltk
from flask import Flask
from nltk.sentiment import SentimentIntensityAnalyzer

# Use the bundled VADER lexicon (sentiment/vader_lexicon.zip) so no download
# is needed when running locally.
nltk.data.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

app = Flask("Sentiment Analyzer")

sia = SentimentIntensityAnalyzer()


@app.get('/')
def home():
    return "Welcome to the Sentiment Analyzer. \
    Use /analyze/text to get the sentiment"


@app.get('/analyze/<input_txt>')
def analyze_sentiment(input_txt):
    # Standard VADER thresholds on the normalized compound score.
    compound = sia.polarity_scores(input_txt)['compound']
    res = "neutral"
    if compound >= 0.05:
        res = "positive"
    elif compound <= -0.05:
        res = "negative"
    return json.dumps({"sentiment": res})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5050")), debug=True)

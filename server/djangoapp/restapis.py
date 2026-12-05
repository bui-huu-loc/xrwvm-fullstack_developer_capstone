import logging
import os
from urllib.parse import quote

import requests
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

backend_url = os.getenv(
    'backend_url', default="http://localhost:3030")
sentiment_analyzer_url = os.getenv(
    'sentiment_analyzer_url',
    default="http://localhost:5050/")


def get_request(endpoint, **kwargs):
    request_url = backend_url + endpoint
    logger.info("GET from %s params=%s", request_url, kwargs)
    try:
        response = requests.get(request_url, params=kwargs or None, timeout=10)
        return response.json()
    except Exception as err:
        logger.error("Network exception occurred: %s", err)
        return None


def analyze_review_sentiments(text):
    request_url = sentiment_analyzer_url + "analyze/" + quote(text, safe='')
    try:
        response = requests.get(request_url, timeout=10)
        return response.json()
    except Exception as err:
        logger.error("Sentiment analysis failed: %s", err)
        return {"sentiment": "neutral"}


def post_review(data_dict):
    request_url = backend_url + "/insert_review"
    try:
        response = requests.post(request_url, json=data_dict, timeout=10)
        return response.json()
    except Exception as err:
        logger.error("Network exception occurred: %s", err)
        return None

import os
from google.cloud.speech_v2 import SpeechClient
from google.cloud.speech_v2.types import cloud_speech
from google.api_core.client_options import ClientOptions

from app.core.config import settings
class SpeackingService:

    def __init__(self):
        try:
            # Instantiates a client
            self.client = SpeechClient(
                client_options=ClientOptions(
                    api_endpoint="us-central1-speech.googleapis.com",
                )
            )
        except Exception as e:
            raise RuntimeError(str(e))
    
    def transcribe_streaming_chirp2(
        self,
        audio_file: str
    ) -> cloud_speech.StreamingRecognizeResponse:

        with open(audio_file, "rb") as f:
            content = f.read()
        
        CHUNK_SIZE = 8000  # 8KB, API 제한(25600)보다 작은 안전한 크기

        stream = [
            content[i:i + CHUNK_SIZE]
            for i in range(0, len(content), CHUNK_SIZE)
        ]
        audio_requests = (
            cloud_speech.StreamingRecognizeRequest(audio=audio) for audio in stream
        )

        recognition_config = cloud_speech.RecognitionConfig(
            auto_decoding_config=cloud_speech.AutoDetectDecodingConfig(),
            language_codes=["en-US"],
            model="chirp_2",
        )
        streaming_config = cloud_speech.StreamingRecognitionConfig(
            config=recognition_config
        )
        config_request = cloud_speech.StreamingRecognizeRequest(
            recognizer=f"projects/{settings.GCP_PROJECT_ID}/locations/us-central1/recognizers/_",
            streaming_config=streaming_config,
        )

        def requests(config: cloud_speech.RecognitionConfig, audio: list):
            yield config
            yield from audio

        # Transcribes the audio into text
        responses_iterator = self.client.streaming_recognize(
            requests=requests(config_request, audio_requests)
        )
        responses = []
        for response in responses_iterator:
            responses.append(response)
            for result in response.results:
                print(f"Transcript: {result.alternatives[0].transcript}")
        transcript = [
            result.alternatives[0].transcript
            for response in responses_iterator
            for result in response.results
            if result.alternatives
        ]

        return " ".join(transcript)

    async def get_ai_feedback(self, text: str):
        pass


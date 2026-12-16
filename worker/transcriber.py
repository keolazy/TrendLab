"""Persistent local faster-whisper worker for TrendLab."""
import argparse
import json
from pathlib import Path
import sys

MAX_BYTES = 50 * 1024 * 1024
MAX_SECONDS = 180
MAX_TEXT = 20000
MODEL_VERSION = "faster-whisper-1.2.1-small-cpu-int8"


def load_model():
    from faster_whisper import WhisperModel

    return WhisperModel("small", device="cpu", compute_type="int8")


def media_duration(media_path):
    import av

    try:
        with av.open(str(media_path), metadata_errors="ignore") as container:
            if not any(stream.type == "audio" for stream in container.streams):
                raise ValueError("This media file has no audio track.")
            duration = container.duration / av.time_base if container.duration else None
            if duration is None:
                audio_streams = [stream for stream in container.streams if stream.type == "audio"]
                stream = audio_streams[0]
                duration = float(stream.duration * stream.time_base) if stream.duration and stream.time_base else None
            if duration is None:
                raise ValueError("Could not determine the media duration.")
            return float(duration)
    except ValueError:
        raise
    except Exception as error:
        raise ValueError("Could not read this audio/video file.") from error


def transcribe(model, media_path):
    media_path = Path(media_path)
    if not media_path.is_file():
        raise ValueError("Temporary media file is missing.")
    if media_path.stat().st_size > MAX_BYTES:
        raise ValueError("Media exceeds the 50 MB limit.")
    duration = media_duration(media_path)
    if duration <= 0 or duration > MAX_SECONDS:
        raise ValueError("Media must be no longer than 3 minutes.")

    segments_iter, info = model.transcribe(str(media_path), beam_size=5, vad_filter=True)
    segments = [
        {
            "startSeconds": max(0.0, float(segment.start)),
            "endSeconds": min(float(segment.end), duration),
            "text": segment.text.strip(),
        }
        for segment in segments_iter if segment.text.strip()
    ]
    text = " ".join(segment["text"] for segment in segments)
    if not text:
        raise ValueError("No clear speech was found in this media.")
    if len(text) > MAX_TEXT:
        raise ValueError("The transcript is too long to store in this browser.")
    return {
        "text": text,
        "language": info.language,
        "durationSeconds": duration,
        "segments": segments,
        "modelVersion": MODEL_VERSION,
    }


def serve_stdio():
    try:
        model = load_model()
    except Exception:
        print(json.dumps({"ready": False, "error": "Could not load the local Whisper small model."}), flush=True)
        return 1
    print(json.dumps({"ready": True}), flush=True)
    for line in sys.stdin:
        request = {}
        try:
            request = json.loads(line)
            if not isinstance(request, dict) or not isinstance(request.get("id"), str):
                raise ValueError("Invalid local worker request.")
            result = transcribe(model, request.get("path", ""))
            response = {"id": request["id"], "result": result}
        except ValueError as error:
            response = {"id": request.get("id") if isinstance(request, dict) else None, "error": str(error)}
        except Exception:
            response = {"id": request.get("id") if isinstance(request, dict) else None, "error": "Local transcription failed. Check worker setup and try again."}
        print(json.dumps(response), flush=True)
    return 0


def main():
    parser = argparse.ArgumentParser(description="Local faster-whisper transcription")
    parser.add_argument("--warm", action="store_true", help="Download/cache the small model once and exit")
    parser.add_argument("--file", help="Transcribe a local audio or video file and print JSON")
    parser.add_argument("--stdio", action="store_true", help=argparse.SUPPRESS)
    args = parser.parse_args()
    if args.warm:
        load_model()
        print("Whisper small model ready and cached.")
        return 0
    if args.file:
        try:
            print(json.dumps(transcribe(load_model(), args.file), ensure_ascii=False))
            return 0
        except ValueError as error:
            print(json.dumps({"error": str(error)}, ensure_ascii=False))
            return 1
    if args.stdio:
        return serve_stdio()
    parser.error("Use --warm, --file PATH, or the app-managed --stdio mode.")


if __name__ == "__main__":
    raise SystemExit(main())

import json
import os
import sys
import glob
from pathlib import Path

def load_env(path=".env"):
    env = {}
    if os.path.exists(path):
        for line in open(path):
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    return env

def main():
    env = load_env(".env")
    key = env.get("sarvam_key") or env.get("SARVAM_API_KEY") or os.environ.get("SARVAM_API_KEY")
    if not key:
        print("ERROR: sarvam_key not found in .env", file=sys.stderr)
        sys.exit(1)

    from sarvamai import SarvamAI
    client = SarvamAI(api_subscription_key=key)

    files = sys.argv[1:]
    if not files:
        print("Usage: python3 transcribe_sarvam.py <audio1> [audio2 ...]", file=sys.stderr)
        sys.exit(1)

    out_dir = Path("work/transcripts/raw")
    out_dir.mkdir(parents=True, exist_ok=True)

    print(f"Creating Sarvam batch job for {len(files)} file(s): {files}")
    job = client.speech_to_text_job.create_job(
        model="saaras:v4",
        mode="transcribe",
        language_code="en-IN",
        with_diarization=True,
        with_timestamps=True,
        timestamp_granularity="segment",
        input_audio_codec="mp3",
        keyterms=["jmancurly", "jman", "Clark", "Arckzy", "Elliot", "Majora", "Maxo", "Backrooms", "Noclip", "round"],
    )

    print(f"Job ID: {job.job_id}")
    with open("work/transcripts/job_id.txt", "w") as f:
        f.write(str(job.job_id))

    print("Uploading files...")
    job.upload_files(file_paths=files)
    print("Starting job...")
    job.start()
    print("Waiting for completion...")
    job.wait_until_complete()
    print("Downloading outputs...")
    job.download_outputs(output_dir=str(out_dir))
    print(f"Done! Outputs saved to {out_dir}")
    for p in sorted(out_dir.glob("*")):
        print(f"  {p.name} ({p.stat().st_size/1024:.1f} KB)")

if __name__ == "__main__":
    main()

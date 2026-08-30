# data_pipeline/download_data.py

import subprocess

DATASET = "innacampo/s-and-p-500-stocks-daily-historical-data-10-years"
OUTPUT_DIR = "data/raw"

def download_dataset():
    print(f"Downloading {DATASET}...")
    subprocess.run(
        [
            "kaggle", "datasets", "download",
            "-d", DATASET,
            "-p", OUTPUT_DIR,
            "--unzip",
        ],
        check=True,
    )
    print(f"Done. Files saved to {OUTPUT_DIR}")

if __name__ == "__main__":
    download_dataset()
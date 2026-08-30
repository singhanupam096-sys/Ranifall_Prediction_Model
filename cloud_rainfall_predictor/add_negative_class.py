"""
Fetch 'Not_A_Cloud' Images from Kaggle
========================================
We use the Intel Image Classification dataset from Kaggle,
extracting buildings, forests, mountains, streets, etc. to serve
as a negative class.
"""

import os
import sys
import shutil
import glob
import numpy as np
from PIL import Image

IMG_SIZE = 128
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, "dataset")
DOWNLOAD_DIR = os.path.join(BASE_DIR, "_kaggle_negative")

# We will use the Intel Image Classification dataset
KAGGLE_DATASET = "puneet6060/intel-image-classification"

def download_kaggle_dataset():
    print(f"\n📥 Downloading negative dataset (not clouds)...")
    os.makedirs(DOWNLOAD_DIR, exist_ok=True)
    try:
        from kaggle.api.kaggle_api_extended import KaggleApi
        api = KaggleApi()
        api.authenticate()
        api.dataset_download_files(KAGGLE_DATASET, path=DOWNLOAD_DIR, unzip=True)
        print("   ✅ Download complete!")
    except Exception as e:
        print(f"❌ Download failed: {e}")
        sys.exit(1)

def process_images():
    print("\n🔄 Selecting random non-cloud images...")
    
    # create target dirs
    train_out = os.path.join(DATASET_DIR, "train", "Not_A_Cloud")
    val_out = os.path.join(DATASET_DIR, "val", "Not_A_Cloud")
    os.makedirs(train_out, exist_ok=True)
    os.makedirs(val_out, exist_ok=True)
    
    # Grab images from the downloaded zip (in seg_train folder)
    search_path = os.path.join(DOWNLOAD_DIR, "**", "*.jpg")
    all_images = glob.glob(search_path, recursive=True)
    
    if not all_images:
        print("❌ No images found in dataset!")
        sys.exit(1)
        
    np.random.seed(42)
    np.random.shuffle(all_images)
    
    # We want ~150-200 images to balance with our other classes.
    # Let's use 200 total images (160 train, 40 val)
    selected_images = all_images[:200]
    
    for i, src_path in enumerate(selected_images):
        try:
            img = Image.open(src_path).convert("RGB")
            img = img.resize((IMG_SIZE, IMG_SIZE), Image.LANCZOS)
            
            split = train_out if i < 160 else val_out
            filename = f"Not_A_Cloud_{i:04d}.jpg"
            dst_path = os.path.join(split, filename)
            img.save(dst_path, quality=95)
        except Exception as e:
            print(f"Failed on {src_path}: {e}")

    print(f"   ✅ Processed 160 train and 40 val images for 'Not_A_Cloud'!")

def cleanup():
    if os.path.exists(DOWNLOAD_DIR):
        print("🧹 Cleaning up temporary files...")
        shutil.rmtree(DOWNLOAD_DIR)
        
if __name__ == "__main__":
    download_kaggle_dataset()
    process_images()
    cleanup()
    print("🎉 Done!")

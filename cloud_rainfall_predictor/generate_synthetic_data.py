"""
Generate Synthetic Cloud Images for Training
=============================================
Creates realistic-looking synthetic cloud images across 4 rainfall categories.
Use this if you don't have a real dataset to get started quickly.

For real projects, replace these with actual cloud photographs.
"""

import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import random


# Configuration
IMG_SIZE = 128
IMAGES_PER_CLASS = 100
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, "dataset")


def create_directories():
    """Create train and val directories for each class."""
    classes = ["No_Rain", "Low_Rainfall", "Moderate_Rainfall", "High_Rainfall"]
    for split in ["train", "val"]:
        for cls in classes:
            path = os.path.join(DATASET_DIR, split, cls)
            os.makedirs(path, exist_ok=True)
    print("✅ Directory structure created.")
    return classes


def add_clouds(draw, img_size, num_clouds, color_range, size_range):
    """Draw elliptical cloud shapes on the image."""
    for _ in range(num_clouds):
        x = random.randint(0, img_size)
        y = random.randint(0, img_size)
        w = random.randint(size_range[0], size_range[1])
        h = random.randint(size_range[0] // 2, size_range[1] // 2)
        color = tuple(random.randint(c[0], c[1]) for c in color_range)
        draw.ellipse([x - w, y - h, x + w, y + h], fill=color)


def generate_no_rain(img_size=IMG_SIZE):
    """Generate clear sky / thin cloud images."""
    # Blue sky with slight variation
    r = random.randint(100, 140)
    g = random.randint(160, 210)
    b = random.randint(220, 255)
    img = Image.new("RGB", (img_size, img_size), (r, g, b))
    draw = ImageDraw.Draw(img)

    # Add thin white clouds
    num_clouds = random.randint(1, 4)
    add_clouds(draw, img_size, num_clouds,
               [(220, 255), (220, 255), (230, 255)],
               (10, 30))

    # Slight blur for realism
    img = img.filter(ImageFilter.GaussianBlur(radius=2))
    return img


def generate_low_rainfall(img_size=IMG_SIZE):
    """Generate light grey scattered cloud images."""
    # Light grey-blue sky
    base = random.randint(160, 200)
    img = Image.new("RGB", (img_size, img_size),
                     (base - 20, base, base + 20))
    draw = ImageDraw.Draw(img)

    # Scattered light grey clouds
    num_clouds = random.randint(5, 10)
    add_clouds(draw, img_size, num_clouds,
               [(170, 210), (170, 210), (180, 220)],
               (15, 40))

    img = img.filter(ImageFilter.GaussianBlur(radius=3))
    return img


def generate_moderate_rainfall(img_size=IMG_SIZE):
    """Generate overcast grey sky images."""
    # Dark grey overcast sky
    base = random.randint(100, 140)
    img = Image.new("RGB", (img_size, img_size),
                     (base, base + 5, base + 10))
    draw = ImageDraw.Draw(img)

    # Dense grey clouds covering most of the sky
    num_clouds = random.randint(10, 20)
    add_clouds(draw, img_size, num_clouds,
               [(90, 150), (95, 150), (100, 155)],
               (20, 50))

    img = img.filter(ImageFilter.GaussianBlur(radius=4))
    return img


def generate_high_rainfall(img_size=IMG_SIZE):
    """Generate dark storm cloud images."""
    # Very dark sky
    base = random.randint(40, 80)
    img = Image.new("RGB", (img_size, img_size),
                     (base, base - 5, base + 5))
    draw = ImageDraw.Draw(img)

    # Dense dark clouds
    num_clouds = random.randint(15, 25)
    add_clouds(draw, img_size, num_clouds,
               [(30, 90), (30, 85), (35, 95)],
               (25, 60))

    # Add some "rain streaks"
    for _ in range(random.randint(20, 50)):
        x = random.randint(0, img_size)
        y1 = random.randint(0, img_size)
        y2 = y1 + random.randint(5, 20)
        gray = random.randint(80, 130)
        draw.line([(x, y1), (x + random.randint(-2, 2), y2)],
                  fill=(gray, gray, gray + 10), width=1)

    img = img.filter(ImageFilter.GaussianBlur(radius=3))
    return img


def generate_dataset():
    """Generate the full synthetic dataset."""
    classes = create_directories()

    generators = {
        "No_Rain": generate_no_rain,
        "Low_Rainfall": generate_low_rainfall,
        "Moderate_Rainfall": generate_moderate_rainfall,
        "High_Rainfall": generate_high_rainfall,
    }

    for cls in classes:
        gen_func = generators[cls]
        total = IMAGES_PER_CLASS
        train_count = int(total * 0.8)
        val_count = total - train_count

        print(f"\n📸 Generating {cls} images...")

        # Training images
        for i in range(train_count):
            img = gen_func()
            path = os.path.join(DATASET_DIR, "train", cls, f"{cls}_{i:04d}.png")
            img.save(path)

        # Validation images
        for i in range(val_count):
            img = gen_func()
            path = os.path.join(DATASET_DIR, "val", cls, f"{cls}_val_{i:04d}.png")
            img.save(path)

        print(f"   ✅ {train_count} train + {val_count} val images")

    print(f"\n🎉 Dataset generation complete!")
    print(f"   Total: {IMAGES_PER_CLASS * 4} images across {len(classes)} classes")
    print(f"   Location: {DATASET_DIR}")


if __name__ == "__main__":
    generate_dataset()

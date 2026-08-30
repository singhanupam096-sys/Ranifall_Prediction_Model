"""Generate project report as .docx file."""
from docx import Document
from docx.shared import Inches, Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
import os

BASE = os.path.dirname(os.path.abspath(__file__))
IMG_DIR = os.path.join(BASE, "models")
OUT = os.path.join(os.path.expanduser("~"), "Desktop", "Rainfall_Prediction_Report.docx")

doc = Document()

# -- Styles --
style = doc.styles['Normal']
style.font.name = 'Times New Roman'
style.font.size = Pt(12)
style.paragraph_format.line_spacing = 1.5

for i in range(1, 4):
    hs = doc.styles[f'Heading {i}']
    hs.font.name = 'Times New Roman'
    hs.font.color.rgb = RGBColor(0, 0, 0)
    hs.font.bold = True
    hs.font.size = Pt(16 - (i - 1) * 2)

def add_title(text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(text)
    r.bold = True
    r.font.size = Pt(22)
    r.font.name = 'Times New Roman'

def add_subtitle(text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(text)
    r.font.size = Pt(13)
    r.font.name = 'Times New Roman'

def add_table(headers, rows):
    t = doc.add_table(rows=1 + len(rows), cols=len(headers), style='Light Grid Accent 1')
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]
        c.text = h
        for p in c.paragraphs:
            for r in p.runs:
                r.bold = True
                r.font.size = Pt(11)
                r.font.name = 'Times New Roman'
    for ri, row in enumerate(rows):
        for ci, val in enumerate(row):
            c = t.rows[ri + 1].cells[ci]
            c.text = str(val)
            for p in c.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(11)
                    r.font.name = 'Times New Roman'
    doc.add_paragraph()

def add_img(path, caption, width=5.5):
    if os.path.exists(path):
        doc.add_picture(path, width=Inches(width))
        last = doc.paragraphs[-1]
        last.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(caption)
        r.italic = True
        r.font.size = Pt(10)

def add_body(text):
    p = doc.add_paragraph(text)
    p.paragraph_format.first_line_indent = Cm(1.27)

def add_bullet(text):
    doc.add_paragraph(text, style='List Bullet')

def add_numbered(text):
    doc.add_paragraph(text, style='List Number')

# ===== COVER PAGE =====
doc.add_paragraph()
doc.add_paragraph()
add_title("Rainfall Prediction from Cloud Images\nUsing Convolutional Neural Networks")
doc.add_paragraph()
add_subtitle("A Mini Project Report")
add_subtitle("Submitted in partial fulfillment of the requirements\nfor the award of the degree of Bachelor of Technology")
doc.add_paragraph()
add_table(["", ""], [
    ["Project Title", "Rainfall Prediction from Cloud Images Using CNN"],
    ["Technology", "Python, PyTorch, Streamlit"],
    ["Domain", "Deep Learning / Image Classification"],
])
doc.add_page_break()

# ===== TABLE OF CONTENTS =====
doc.add_heading("Table of Contents", level=1)
toc_items = [
    "1. Abstract", "2. Introduction", "3. Problem Statement", "4. Objectives",
    "5. Literature Review", "6. System Requirements", "7. System Architecture and Design",
    "8. Dataset Description", "9. Implementation", "10. Results and Analysis",
    "11. Web Interface", "12. Advantages and Limitations", "13. Future Scope",
    "14. Conclusion", "15. References"
]
for item in toc_items:
    doc.add_paragraph(item)
doc.add_page_break()

# ===== 1. ABSTRACT =====
doc.add_heading("1. Abstract", level=1)
add_body("This project presents a deep learning-based approach for predicting rainfall intensity by classifying cloud images using a Convolutional Neural Network (CNN). The system takes a photograph of the sky as input and classifies it into one of five categories: No Rain, Low Rainfall, Moderate Rainfall, High Rainfall, and Not A Cloud. The CNN model was built from scratch using PyTorch and trained on a dataset of 1,060 training images and 265 validation images spanning five classes. The model architecture consists of four convolutional blocks with batch normalization, followed by a fully connected classification head with dropout regularization. Techniques such as data augmentation, class weighting for imbalanced data, cosine annealing learning rate scheduling, and early stopping were employed to improve generalization. The trained model achieved a validation accuracy of approximately 87.5%. A user-friendly web interface was developed using Streamlit, allowing users to upload cloud images and receive real-time rainfall predictions with confidence scores and class-wise probability breakdowns.")
doc.add_page_break()

# ===== 2. INTRODUCTION =====
doc.add_heading("2. Introduction", level=1)
add_body("Weather prediction has always been a critical area of study, directly impacting agriculture, disaster management, transportation, and daily human activities. Rainfall, in particular, is one of the most important meteorological parameters. Traditional weather forecasting relies on expensive meteorological equipment such as Doppler radar, weather satellites, and ground-based sensor networks, which are not accessible to the general public.")
add_body("Cloud formation patterns have long been used by meteorologists as visual indicators of impending weather conditions. Different types of clouds — from thin, wispy cirrus clouds indicating fair weather to dense, dark cumulonimbus clouds signaling heavy storms — carry valuable information about potential rainfall. This observation forms the foundation of our project: can a machine learning model be trained to look at a photograph of the sky and predict how much rainfall is likely?")
add_body("In recent years, Convolutional Neural Networks (CNNs) have demonstrated remarkable success in image classification tasks, achieving human-level or better performance across a wide range of visual recognition challenges. CNNs are particularly well suited for this problem because they can automatically learn hierarchical visual features — from low-level edges and textures to high-level patterns like cloud density, darkness, and formation type — without requiring manual feature engineering.")
add_body("This project leverages these capabilities to build a CNN-based system that classifies cloud images into four rainfall intensity levels plus a negative class for non-cloud images. The system includes a complete pipeline from data preparation and model training to evaluation and deployment through an interactive web application.")
doc.add_page_break()

# ===== 3. PROBLEM STATEMENT =====
doc.add_heading("3. Problem Statement", level=1)
add_body("To design and develop a deep learning system using Convolutional Neural Networks that can classify photographs of the sky into distinct rainfall intensity categories based on visual cloud patterns, providing an accessible and automated alternative to traditional meteorological equipment for preliminary rainfall estimation.")
doc.add_page_break()

# ===== 4. OBJECTIVES =====
doc.add_heading("4. Objectives", level=1)
add_numbered("To build a custom CNN model using PyTorch for multi-class image classification of cloud images.")
add_numbered("To classify cloud images into five categories: No Rain, Low Rainfall, Moderate Rainfall, High Rainfall, and Not A Cloud.")
add_numbered("To handle class imbalance in the dataset using weighted loss functions and data augmentation techniques.")
add_numbered("To evaluate the model's performance using standard classification metrics including accuracy, precision, recall, F1-score, and confusion matrix analysis.")
add_numbered("To develop a Streamlit-based web interface for real-time rainfall prediction from user-uploaded cloud images.")
doc.add_page_break()

# ===== 5. LITERATURE REVIEW =====
doc.add_heading("5. Literature Review", level=1)
add_body("Image classification using deep learning has been an active area of research since the breakthrough performance of AlexNet in the 2012 ImageNet Large Scale Visual Recognition Challenge (ILSVRC). Since then, increasingly sophisticated architectures such as VGGNet, GoogLeNet, ResNet, and EfficientNet have pushed the boundaries of visual recognition.")
add_body("In the context of weather and cloud classification, several studies have explored the use of CNNs. Traditional cloud classification follows the World Meteorological Organization (WMO) system, which categorizes clouds into ten genera based on their appearance and altitude. Researchers have applied deep learning to automate this classification process using ground-based sky camera images.")
add_body("The key insight motivating our project is the correlation between cloud visual characteristics and precipitation potential. Dark, thick clouds with high vertical development (cumulonimbus) are associated with heavy rainfall, while thin, white clouds (cirrus) typically indicate fair weather. CNNs are well suited to capture these visual differences through learned convolutional filters.")
add_body("PyTorch, developed by Meta AI, has emerged as one of the leading deep learning frameworks due to its dynamic computation graph, intuitive Python-first API, and strong research community support. We chose PyTorch for this project due to its flexibility and ease of debugging.")
doc.add_page_break()

# ===== 6. SYSTEM REQUIREMENTS =====
doc.add_heading("6. System Requirements", level=1)
doc.add_heading("6.1 Software Requirements", level=2)
add_table(["Software", "Version", "Purpose"], [
    ["Python", "3.x", "Programming language"],
    ["PyTorch", "≥ 2.0.0", "Deep learning framework"],
    ["torchvision", "≥ 0.15.0", "Image transforms and utilities"],
    ["NumPy", "≥ 1.23.0", "Numerical computations"],
    ["Pillow (PIL)", "≥ 9.0.0", "Image loading and processing"],
    ["Matplotlib", "≥ 3.5.0", "Plotting training curves and graphs"],
    ["scikit-learn", "≥ 1.1.0", "Evaluation metrics"],
    ["Streamlit", "≥ 1.20.0", "Web application framework"],
])
doc.add_heading("6.2 Hardware Requirements", level=2)
add_table(["Component", "Minimum Requirement"], [
    ["Processor", "Intel i5 or equivalent"],
    ["RAM", "4 GB (8 GB recommended)"],
    ["Storage", "500 MB for dataset and models"],
    ["GPU", "Optional (CUDA-compatible for faster training)"],
])
doc.add_page_break()

# ===== 7. SYSTEM ARCHITECTURE =====
doc.add_heading("7. System Architecture and Design", level=1)
doc.add_heading("7.1 System Overview", level=2)
add_body("The project follows a modular architecture with distinct components for data preparation, model training, evaluation, prediction, and web deployment.")
add_body("Data Flow: Input Cloud Image → Preprocessing (Resize, Normalize, Augment) → CNN Feature Extraction (4 Conv Blocks) → Classification Head (FC Layers) → Softmax Probabilities → Predicted Rainfall Category → Web UI Display with Confidence.")

doc.add_heading("7.2 Project File Structure", level=2)
files = [
    ["dataset/train/", "Training images (1,060 total across 5 classes)"],
    ["dataset/val/", "Validation images (265 total across 5 classes)"],
    ["models/cnn_model.pth", "Trained CNN weights (~11 MB)"],
    ["train_cnn.py", "Model training script"],
    ["model.py", "CNN architecture definition"],
    ["predict.py", "Single-image prediction script"],
    ["evaluate.py", "Model evaluation and metrics"],
    ["app.py", "Streamlit web application"],
    ["requirements.txt", "Python dependencies"],
]
add_table(["File / Directory", "Purpose"], files)

doc.add_heading("7.3 CNN Model Architecture", level=2)
add_body("The model (CloudCNN) consists of four convolutional blocks followed by a fully connected classification head. The architecture is designed to progressively extract features at increasing levels of abstraction.")
add_body("Block 1 — Basic Features (edges, colors): Conv2D(3→32) → BatchNorm → ReLU → Conv2D(32→32) → BatchNorm → ReLU → MaxPool(2×2)")
add_body("Block 2 — Intermediate Features (textures): Conv2D(32→64) → BatchNorm → ReLU → Conv2D(64→64) → BatchNorm → ReLU → MaxPool(2×2)")
add_body("Block 3 — Complex Features (cloud patterns): Conv2D(64→128) → BatchNorm → ReLU → Conv2D(128→128) → BatchNorm → ReLU → MaxPool(2×2)")
add_body("Block 4 — High-Level Features (storm patterns): Conv2D(128→256) → BatchNorm → ReLU → AdaptiveAvgPool(4×4)")
add_body("Classification Head: Flatten(4096) → Dense(512) → ReLU → Dropout(0.5) → Dense(128) → ReLU → Dropout(0.3) → Dense(5) → Softmax")

add_table(["Layer Type", "Purpose"], [
    ["Conv2D", "Extracts spatial features (edges, textures, cloud patterns)"],
    ["BatchNorm2d", "Normalizes activations, stabilizes training"],
    ["ReLU", "Non-linearity for complex decision boundaries"],
    ["MaxPool2d", "Reduces spatial dimensions, retains key features"],
    ["AdaptiveAvgPool2d", "Fixed 4×4 output regardless of input size"],
    ["Flatten", "Converts 2D feature maps to 1D vector"],
    ["Linear (Dense)", "Fully connected layers for classification"],
    ["Dropout", "Prevents overfitting (50% and 30%)"],
])
doc.add_page_break()

# ===== 8. DATASET DESCRIPTION =====
doc.add_heading("8. Dataset Description", level=1)
doc.add_heading("8.1 Classification Categories", level=2)
add_table(["Category", "Description", "Visual Characteristics", "Est. Rainfall"], [
    ["No Rain", "Clear or partly cloudy sky", "Blue sky, thin white clouds", "0 mm/hr"],
    ["Low Rainfall", "Light drizzle conditions", "Scattered light grey clouds", "0.1–2.5 mm/hr"],
    ["Moderate Rainfall", "Steady rainfall", "Overcast grey sky, thick cover", "2.5–7.5 mm/hr"],
    ["High Rainfall", "Heavy downpour/storms", "Dark, dense cumulonimbus", "7.5+ mm/hr"],
    ["Not A Cloud", "Non-cloud images", "Buildings, forests, streets", "N/A"],
])

doc.add_heading("8.2 Dataset Distribution", level=2)
add_table(["Class", "Training", "Validation", "Total"], [
    ["No Rain", "488", "122", "610"],
    ["High Rainfall", "172", "43", "215"],
    ["Not A Cloud", "160", "40", "200"],
    ["Low Rainfall", "120", "30", "150"],
    ["Moderate Rainfall", "120", "30", "150"],
    ["Total", "1,060", "265", "1,325"],
])
add_body("The split ratio is approximately 80% training and 20% validation. The dataset exhibits class imbalance, with the No Rain class being significantly larger. This is addressed through class-weighted loss computation during training.")

doc.add_heading("8.3 Data Sources", level=2)
add_bullet("Cloud images (4 rainfall classes): Sourced from cloud image datasets and web-scraped sky photographs.")
add_bullet("Not A Cloud (negative class): Extracted from the Intel Image Classification dataset (Kaggle), containing buildings, forests, mountains, streets, and other non-cloud scenes.")
doc.add_page_break()

# ===== 9. IMPLEMENTATION =====
doc.add_heading("9. Implementation", level=1)
doc.add_heading("9.1 Data Preprocessing and Augmentation", level=2)
add_body("All images are resized to 224 × 224 pixels and normalized to the range [-1, 1] using mean and standard deviation of 0.5 per channel.")
add_table(["Augmentation Technique", "Parameter", "Purpose"], [
    ["Random Crop", "224×224 from 256×256", "Spatial variation"],
    ["Random Horizontal Flip", "p = 0.5", "Orientation invariance"],
    ["Random Vertical Flip", "p = 0.2", "Additional orientation variance"],
    ["Random Rotation", "±30°", "Rotational invariance"],
    ["Random Affine", "translate=0.15, scale=0.85–1.15", "Position and scale variation"],
    ["Color Jitter", "brightness=0.3, contrast=0.3", "Lighting robustness"],
    ["Random Grayscale", "p = 0.05", "Color invariance"],
    ["Random Erasing", "p = 0.1, scale=0.02–0.1", "Occlusion robustness"],
])

doc.add_heading("9.2 Handling Class Imbalance", level=2)
add_body("The dataset is imbalanced (No Rain has 488 images vs 120 for Low Rainfall). Inverse-frequency class weights are computed and passed to the Cross-Entropy loss: weight_i = total_samples / (num_classes × count_i). This penalizes misclassification of underrepresented classes more heavily.")

doc.add_heading("9.3 Training Configuration", level=2)
add_table(["Hyperparameter", "Value", "Rationale"], [
    ["Input Size", "224 × 224", "Preserves more visual detail"],
    ["Batch Size", "16", "Small batches for limited dataset"],
    ["Epochs", "60 (max)", "Early stopping may trigger sooner"],
    ["Learning Rate", "0.0005", "Conservative for stable convergence"],
    ["Optimizer", "Adam (weight_decay=1e-4)", "Adaptive with L2 regularization"],
    ["LR Scheduler", "CosineAnnealingWarmRestarts", "Smooth decay with warm restarts"],
    ["Loss Function", "CrossEntropyLoss (weighted)", "Multi-class with class balancing"],
    ["Early Stopping", "Patience = 12 epochs", "Stops if accuracy plateaus"],
])

doc.add_heading("9.4 Training Loop", level=2)
add_numbered("Forward Pass: Input batch through CNN to obtain logits.")
add_numbered("Loss Computation: Weighted cross-entropy loss between predictions and true labels.")
add_numbered("Backward Pass: Compute gradients via backpropagation.")
add_numbered("Parameter Update: Adam optimizer updates model weights.")
add_numbered("Validation: Evaluate on validation set (no gradients, no augmentation).")
add_numbered("Model Checkpointing: Save weights if validation accuracy improves.")
add_numbered("Learning Rate Update: Cosine annealing scheduler adjusts the learning rate.")
add_numbered("Early Stopping Check: If no improvement for 12 epochs, training halts.")
add_body("The best model weights (by validation accuracy) are saved to models/cnn_model.pth.")
doc.add_page_break()

# ===== 10. RESULTS =====
doc.add_heading("10. Results and Analysis", level=1)
doc.add_heading("10.1 Training History", level=2)
add_img(os.path.join(IMG_DIR, "training_history_cnn.png"), "Figure 1: Training and Validation Accuracy/Loss curves over epochs")
add_body("Both training and validation accuracy show a clear upward trend. Validation accuracy reaches approximately 87.5% at its peak. The fact that validation accuracy exceeds training accuracy is expected with heavy data augmentation — augmented training images are harder to classify than clean validation images. No severe overfitting is observed. Training was terminated by early stopping after approximately 33 epochs.")

doc.add_heading("10.2 Confusion Matrix", level=2)
add_img(os.path.join(IMG_DIR, "confusion_matrix_cnn.png"), "Figure 2: Confusion Matrix — CNN Model on validation set")
add_table(["Class", "Correct", "Misclassified", "Accuracy"], [
    ["High Rainfall", "38 / 43", "5", "88.4%"],
    ["Low Rainfall", "27 / 30", "3", "90.0%"],
    ["Moderate Rainfall", "26 / 30", "4", "86.7%"],
    ["No Rain", "103 / 122", "19", "84.4%"],
    ["Not A Cloud", "38 / 40", "2", "95.0%"],
])

doc.add_heading("10.3 Overall Performance Summary", level=2)
add_table(["Metric", "Value"], [
    ["Overall Validation Accuracy", "~87.5%"],
    ["Total Correct Predictions", "232 / 265"],
    ["Best Performing Class", "Not A Cloud (95.0%)"],
    ["Most Challenging Class", "No Rain (84.4%)"],
    ["Model Size", "~11 MB"],
    ["Total Parameters", "~2.4 million"],
])
doc.add_page_break()

# ===== 11. WEB INTERFACE =====
doc.add_heading("11. Web Interface", level=1)
add_body("A user-friendly web interface was developed using Streamlit to demonstrate the trained model interactively.")
doc.add_heading("11.1 Features", level=2)
add_bullet("Image Upload: Users can upload cloud images in JPG, JPEG, PNG, BMP, or WebP format.")
add_bullet("Real-time Prediction: The uploaded image is preprocessed and passed through the CNN model instantly.")
add_bullet("Prediction Card: Displays predicted category with emoji, confidence %, and description.")
add_bullet("Rainfall Estimate: Shows estimated rainfall range in mm/hr.")
add_bullet("Class Probabilities: Bar chart breakdown of all five class probabilities.")
add_bullet("Advisory Message: Practical advice based on the prediction.")
doc.add_heading("11.2 Usage", level=2)
add_body("The application is launched with the command: streamlit run app.py")
add_body("The model is loaded using Streamlit's @st.cache_resource decorator to avoid reloading on every interaction, ensuring fast response times.")
doc.add_page_break()

# ===== 12. ADVANTAGES AND LIMITATIONS =====
doc.add_heading("12. Advantages and Limitations", level=1)
doc.add_heading("12.1 Advantages", level=2)
add_numbered("Automated Classification: No need for manual assessment by trained meteorologists.")
add_numbered("Accessible: Requires only a photograph of the sky — no specialized equipment.")
add_numbered("Real-time Predictions: Inference in milliseconds.")
add_numbered("Lightweight Model: ~11 MB, suitable for resource-constrained devices.")
add_numbered("Robust to Noise: Data augmentation and dropout provide resilience.")
add_numbered("Negative Class Filtering: Gracefully handles irrelevant inputs.")
add_numbered("Interactive Web Interface: Accessible to non-technical users.")
doc.add_heading("12.2 Limitations", level=2)
add_numbered("Dataset Size: 1,325 images is relatively small for deep learning.")
add_numbered("Class Imbalance: No Rain class is overrepresented despite weighted loss.")
add_numbered("Geographical Bias: Accuracy may vary across regions.")
add_numbered("Single Image Input: Does not consider temporal cloud changes.")
add_numbered("No Quantitative Measurement: Categorical, not precise mm/hr.")
doc.add_page_break()

# ===== 13. FUTURE SCOPE =====
doc.add_heading("13. Future Scope", level=1)
add_numbered("Larger and more diverse datasets from weather stations and satellite feeds.")
add_numbered("Transfer learning with ResNet-50, EfficientNet, or Vision Transformers (ViT).")
add_numbered("Temporal analysis using video sequences or time-lapse cloud imagery.")
add_numbered("Multi-modal fusion combining visual data with meteorological sensors.")
add_numbered("Mobile deployment via TensorFlow Lite or PyTorch Mobile.")
add_numbered("Regression output for continuous rainfall values (mm/hr).")
add_numbered("Ensemble methods combining multiple model architectures.")
doc.add_page_break()

# ===== 14. CONCLUSION =====
doc.add_heading("14. Conclusion", level=1)
add_body("This project successfully demonstrates the application of Convolutional Neural Networks for rainfall prediction based on visual cloud image analysis. A custom CNN model with four convolutional blocks was designed, trained, and evaluated using PyTorch on a dataset of 1,325 cloud images spanning five classes. The model achieved a validation accuracy of approximately 87.5%, with the Not A Cloud class achieving the highest per-class accuracy of 95.0%.")
add_body("Several techniques were employed to maximize performance despite the relatively small and imbalanced dataset: extensive data augmentation, inverse-frequency class weighting, cosine annealing learning rate scheduling, dropout regularization, and early stopping. The training curves confirm that the model converged without severe overfitting.")
add_body("The system was deployed through an interactive Streamlit web application, enabling real-time rainfall prediction from user-uploaded cloud photographs. The application presents predictions with confidence scores, probability breakdowns, and practical advisory messages, making it accessible and useful for non-technical users.")
add_body("While the current system has limitations related to dataset size and single-image analysis, it establishes a solid foundation for future enhancements through transfer learning, temporal analysis, and multi-modal data fusion. The project demonstrates that deep learning can serve as a viable, low-cost alternative for preliminary rainfall estimation based solely on visual observation of cloud patterns.")
doc.add_page_break()

# ===== 15. REFERENCES =====
doc.add_heading("15. References", level=1)
refs = [
    "LeCun, Y., Bengio, Y., & Hinton, G. (2015). Deep learning. Nature, 521(7553), 436–444.",
    "Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. Advances in Neural Information Processing Systems, 25.",
    "Paszke, A., et al. (2019). PyTorch: An imperative style, high-performance deep learning library. Advances in Neural Information Processing Systems, 32.",
    "He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. Proceedings of the IEEE CVPR, 770–778.",
    "Ioffe, S., & Szegedy, C. (2015). Batch normalization: Accelerating deep network training. International Conference on Machine Learning, 448–456.",
    "Srivastava, N., et al. (2014). Dropout: A simple way to prevent neural networks from overfitting. JMLR, 15(1), 1929–1958.",
    "Kingma, D. P., & Ba, J. (2015). Adam: A method for stochastic optimization. ICLR.",
    "Loshchilov, I., & Hutter, F. (2017). SGDR: Stochastic gradient descent with warm restarts. ICLR.",
    "Streamlit Documentation. https://docs.streamlit.io/",
    "PyTorch Documentation. https://pytorch.org/docs/",
]
for i, ref in enumerate(refs, 1):
    doc.add_paragraph(f"[{i}] {ref}")

doc.add_paragraph()
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("This report was prepared as part of the mini project submission for the Bachelor of Technology program.")
r.italic = True

doc.save(OUT)
print(f"✅ Report saved to: {OUT}")

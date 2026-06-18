import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import load_model
from preprocess import preprocess_image
from gradcam import make_gradcam_heatmap, save_and_display_gradcam
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

# Load Model
MODEL_PATH = 'trained_model/deepfake_detector.h5'
# For this mock implementation, we won't actually load a model to avoid heavy dependencies on initial run
# In a real scenario:
# model = load_model(MODEL_PATH)

def analyze_image(image_path):
    # This is a stub for the actual model prediction
    # In production, it would be:
    # img_tensor, original_face = preprocess_image(image_path)
    # prediction = model.predict(img_tensor)[0][0]
    # is_fake = prediction > 0.5
    
    # Mocking prediction logic for the SaaS demo
    np.random.seed()
    score = np.random.uniform(0, 1)
    is_fake = score > 0.5
    
    confidence = score * 100 if is_fake else (1 - score) * 100
    
    # Mocking Grad-CAM
    # In production:
    # heatmap = make_gradcam_heatmap(img_tensor, model, 'last_conv_layer')
    # heatmap_path = save_and_display_gradcam(image_path, heatmap)
    
    anomalies = []
    if is_fake:
        if np.random.rand() > 0.5: anomalies.append("Inconsistent facial lighting detected")
        if np.random.rand() > 0.5: anomalies.append("GAN artifacts found around the eyes")
        if np.random.rand() > 0.5: anomalies.append("Pixel blending anomalies at the jawline")
        if len(anomalies) == 0: anomalies.append("Texture inconsistencies detected")
    
    return {
        "isFake": bool(is_fake),
        "confidenceScore": round(confidence, 1),
        "prediction": "Deepfake" if is_fake else "Authentic",
        "anomalies": anomalies,
        "heatmapImage": "mock_heatmap_url.jpg" # Stub
    }

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    if file:
        filename = secure_filename(file.filename)
        filepath = os.path.join('/tmp', filename)
        file.save(filepath)
        
        try:
            result = analyze_image(filepath)
            os.remove(filepath)
            return jsonify(result)
        except Exception as e:
            if os.path.exists(filepath):
                os.remove(filepath)
            return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)

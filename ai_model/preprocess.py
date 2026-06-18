import cv2
import numpy as np

def extract_face(image_path):
    """
    Extracts the face from the image using OpenCV Haar Cascades.
    Returns the cropped face image or original image if no face is found.
    """
    img = cv2.imread(image_path)
    if img is None:
        raise ValueError(f"Could not read image: {image_path}")

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)
    
    if len(faces) == 0:
        return img # No face found, return whole image
        
    x, y, w, h = faces[0]
    face_img = img[y:y+h, x:x+w]
    return face_img

def preprocess_image(image_path, target_size=(224, 224)):
    """
    Preprocesses the image for the CNN model.
    """
    face_img = extract_face(image_path)
    
    # Resize to target size
    img_resized = cv2.resize(face_img, target_size)
    
    # Convert BGR to RGB
    img_rgb = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)
    
    # Normalize pixel values
    img_normalized = img_rgb / 255.0
    
    # Add batch dimension
    img_batch = np.expand_dims(img_normalized, axis=0)
    
    return img_batch, face_img

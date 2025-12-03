"""
EpidermAI Machine Learning Model
Skin condition analysis and classification using deep learning
"""

import numpy as np
import cv2
from PIL import Image
import io
import base64
from typing import Dict, List, Tuple, Optional
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Try to import TensorFlow/Keras for deep learning
try:
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras import layers
    TENSORFLOW_AVAILABLE = True
except ImportError:
    TENSORFLOW_AVAILABLE = False
    logger.warning("TensorFlow not installed. Install with: pip install tensorflow")

# Try to import scikit-learn for preprocessing
try:
    from sklearn.preprocessing import StandardScaler
    SKLEARN_AVAILABLE = True
except ImportError:
    SKLEARN_AVAILABLE = False
    logger.warning("scikit-learn not installed. Install with: pip install scikit-learn")


class SkinConditionModel:
    """
    Machine Learning Model for Skin Condition Classification
    Analyzes images and provides real-time predictions
    """
    
    def __init__(self, model_path: Optional[str] = None):
        """
        Initialize the model
        
        Args:
            model_path: Path to pre-trained model (optional)
        """
        self.model = None
        self.model_path = model_path
        self.input_size = (224, 224)  # Standard input size for CNN
        self.classes = [
            'Healthy Skin',
            'Acne',
            'Eczema',
            'Psoriasis',
            'Melanoma',
            'Dermatitis',
            'Rosacea'
        ]
        
        # Severity scale (0-100)
        self.severity_scale = {
            'Healthy Skin': 0,
            'Acne': 45,
            'Eczema': 60,
            'Psoriasis': 70,
            'Melanoma': 95,
            'Dermatitis': 55,
            'Rosacea': 50
        }
        
        # Load model if path provided
        if model_path and TENSORFLOW_AVAILABLE:
            self._load_model(model_path)
        else:
            self._initialize_default_model()
    
    def _initialize_default_model(self):
        """Create a default CNN model for skin classification"""
        if not TENSORFLOW_AVAILABLE:
            logger.warning("TensorFlow not available. Model will use rule-based analysis.")
            return
        
        logger.info("Initializing default CNN model...")
        self.model = keras.Sequential([
            layers.Input(shape=(224, 224, 3)),
            
            # Block 1
            layers.Conv2D(32, 3, padding='same', activation='relu'),
            layers.BatchNormalization(),
            layers.Conv2D(32, 3, padding='same', activation='relu'),
            layers.MaxPooling2D(2),
            layers.Dropout(0.25),
            
            # Block 2
            layers.Conv2D(64, 3, padding='same', activation='relu'),
            layers.BatchNormalization(),
            layers.Conv2D(64, 3, padding='same', activation='relu'),
            layers.MaxPooling2D(2),
            layers.Dropout(0.25),
            
            # Block 3
            layers.Conv2D(128, 3, padding='same', activation='relu'),
            layers.BatchNormalization(),
            layers.Conv2D(128, 3, padding='same', activation='relu'),
            layers.MaxPooling2D(2),
            layers.Dropout(0.25),
            
            # Fully Connected Layers
            layers.Flatten(),
            layers.Dense(256, activation='relu'),
            layers.Dropout(0.5),
            layers.Dense(128, activation='relu'),
            layers.Dropout(0.5),
            layers.Dense(len(self.classes), activation='softmax')
        ])
        
        self.model.compile(
            optimizer=keras.optimizers.Adam(learning_rate=0.001),
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        logger.info("Model initialized successfully")
    
    def _load_model(self, model_path: str):
        """Load a pre-trained model"""
        try:
            self.model = keras.models.load_model(model_path)
            logger.info(f"Model loaded from {model_path}")
        except Exception as e:
            logger.error(f"Failed to load model: {e}")
            self._initialize_default_model()
    
    def preprocess_image(self, image_input) -> np.ndarray:
        """
        Preprocess image for model input
        
        Args:
            image_input: PIL Image, numpy array, or file path
            
        Returns:
            Preprocessed image array (224, 224, 3)
        """
        try:
            # Handle different input types
            if isinstance(image_input, str):
                # File path
                img = Image.open(image_input)
            elif isinstance(image_input, np.ndarray):
                # Numpy array
                img = Image.fromarray(image_input.astype('uint8'))
            elif isinstance(image_input, Image.Image):
                # PIL Image
                img = image_input
            else:
                raise ValueError("Invalid image input type")
            
            # Convert to RGB if necessary
            if img.mode != 'RGB':
                img = img.convert('RGB')
            
            # Resize to model input size
            img = img.resize(self.input_size, Image.Resampling.LANCZOS)
            
            # Convert to numpy array
            img_array = np.array(img, dtype=np.float32)
            
            # Normalize to [0, 1]
            img_array = img_array / 255.0
            
            # Add batch dimension
            img_array = np.expand_dims(img_array, axis=0)
            
            return img_array
        
        except Exception as e:
            logger.error(f"Error preprocessing image: {e}")
            raise
    
    def analyze_image_features(self, image_array: np.ndarray) -> Dict:
        """
        Extract and analyze visual features from image
        Used for rule-based analysis when deep learning model unavailable
        
        Args:
            image_array: Preprocessed image array
            
        Returns:
            Dictionary of extracted features
        """
        # Remove batch dimension for analysis
        img = (image_array[0] * 255).astype('uint8')
        
        features = {
            'color_distribution': self._analyze_color(img),
            'texture_properties': self._analyze_texture(img),
            'edge_density': self._analyze_edges(img),
            'moisture_level': self._estimate_moisture(img),
            'redness_index': self._calculate_redness(img)
        }
        
        return features
    
    def _analyze_color(self, img: np.ndarray) -> Dict:
        """Analyze color distribution"""
        # Convert to HSV for better color analysis
        hsv = cv2.cvtColor(img, cv2.COLOR_RGB2HSV)
        
        # Calculate color statistics
        h_mean = np.mean(hsv[:, :, 0])
        s_mean = np.mean(hsv[:, :, 1])
        v_mean = np.mean(hsv[:, :, 2])
        
        return {
            'hue': float(h_mean),
            'saturation': float(s_mean),
            'value': float(v_mean)
        }
    
    def _analyze_texture(self, img: np.ndarray) -> Dict:
        """Analyze texture properties using Laplacian"""
        gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
        laplacian = cv2.Laplacian(gray, cv2.CV_64F)
        
        texture_variance = np.var(laplacian)
        texture_mean = np.mean(np.abs(laplacian))
        
        return {
            'variance': float(texture_variance),
            'roughness': float(texture_mean)
        }
    
    def _analyze_edges(self, img: np.ndarray) -> float:
        """Detect edge density (indicates skin conditions)"""
        gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
        edges = cv2.Canny(gray, 100, 200)
        
        edge_density = np.sum(edges) / (edges.shape[0] * edges.shape[1])
        return float(edge_density)
    
    def _estimate_moisture(self, img: np.ndarray) -> float:
        """Estimate skin moisture level based on brightness variance"""
        gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
        # Higher variance in brightness often indicates dryness
        moisture_level = 100 - min(np.std(gray), 100)
        return float(moisture_level)
    
    def _calculate_redness(self, img: np.ndarray) -> float:
        """Calculate redness index (R channel vs B channel)"""
        r_channel = img[:, :, 0]
        b_channel = img[:, :, 2]
        
        # Redness is high when red is much greater than blue
        redness = np.mean(r_channel.astype(float) - b_channel.astype(float))
        return float(np.clip(redness / 255 * 100, 0, 100))
    
    def predict(self, image_input) -> Dict:
        """
        Predict skin condition from image
        
        Args:
            image_input: Image file path, PIL Image, or numpy array
            
        Returns:
            Dictionary with prediction results
        """
        try:
            # Preprocess image
            preprocessed = self.preprocess_image(image_input)
            
            if TENSORFLOW_AVAILABLE and self.model:
                # Use deep learning model
                predictions = self.model.predict(preprocessed, verbose=0)
                prediction_scores = predictions[0]
            else:
                # Use rule-based analysis
                logger.info("Using rule-based analysis (TensorFlow not available)")
                features = self.analyze_image_features(preprocessed)
                prediction_scores = self._rule_based_prediction(features)
            
            # Get top prediction
            top_idx = np.argmax(prediction_scores)
            top_class = self.classes[top_idx]
            top_confidence = float(prediction_scores[top_idx])
            
            # Get top 3 predictions
            top_3_idx = np.argsort(prediction_scores)[::-1][:3]
            top_3_predictions = [
                {
                    'condition': self.classes[idx],
                    'confidence': float(prediction_scores[idx]),
                    'severity': self.severity_scale.get(self.classes[idx], 50)
                }
                for idx in top_3_idx
            ]
            
            # Additional analysis
            features = self.analyze_image_features(preprocessed)
            
            result = {
                'primary_condition': top_class,
                'confidence': top_confidence,
                'severity': self.severity_scale.get(top_class, 50),
                'all_predictions': top_3_predictions,
                'features': {
                    'color_analysis': features['color_distribution'],
                    'texture_analysis': features['texture_properties'],
                    'edge_density': features['edge_density'],
                    'moisture_level': features['moisture_level'],
                    'redness_index': features['redness_index']
                },
                'recommendations': self._get_recommendations(top_class),
                'confidence_score': float(top_confidence * 100)
            }
            
            return result
        
        except Exception as e:
            logger.error(f"Prediction error: {e}")
            raise
    
    def _rule_based_prediction(self, features: Dict) -> np.ndarray:
        """
        Generate predictions based on extracted features
        Used when deep learning model unavailable
        
        Args:
            features: Extracted image features
            
        Returns:
            Prediction scores for each class
        """
        scores = np.zeros(len(self.classes))
        
        redness = features['redness_index']
        edge_density = features['edge_density']
        roughness = features['texture_properties']['roughness']
        
        # Simple rule-based logic
        scores[0] = max(0, 80 - redness - edge_density * 50)  # Healthy
        scores[1] = redness * 0.6 + edge_density * 40  # Acne
        scores[2] = roughness * 30 + edge_density * 30  # Eczema
        scores[3] = redness * 0.4 + roughness * 40  # Psoriasis
        scores[4] = max(redness * 0.8, edge_density * 50)  # Melanoma
        scores[5] = redness * 0.7 + edge_density * 20  # Dermatitis
        scores[6] = redness * 0.9 - roughness * 10  # Rosacea
        
        # Normalize to probabilities
        scores = np.clip(scores, 0, 100)
        scores = scores / np.sum(scores)
        
        return scores
    
    def _get_recommendations(self, condition: str) -> List[str]:
        """Get care recommendations based on condition"""
        recommendations_db = {
            'Healthy Skin': [
                'Maintain your current skincare routine',
                'Use sunscreen daily (SPF 30+)',
                'Stay hydrated and eat antioxidant-rich foods',
                'Get adequate sleep (7-9 hours)'
            ],
            'Acne': [
                'Use salicylic acid or benzoyl peroxide treatments',
                'Keep skin clean but avoid over-washing',
                'Avoid touching your face',
                'Consider professional dermatology consultation',
                'Use non-comedogenic skincare products'
            ],
            'Eczema': [
                'Use fragrance-free moisturizers regularly',
                'Avoid harsh soaps and hot water',
                'Apply moisturizer on damp skin',
                'Consider topical corticosteroids',
                'Consult dermatologist for treatment plan'
            ],
            'Psoriasis': [
                'Moisturize skin regularly',
                'Avoid triggers (stress, infections, injuries)',
                'Consider topical treatments (corticosteroids)',
                'Phototherapy may be recommended',
                'See dermatologist for specialized care'
            ],
            'Melanoma': [
                '⚠️ URGENT: Consult a dermatologist immediately',
                'Do not delay medical evaluation',
                'Bring photo records to appointment',
                'Get professional skin examination'
            ],
            'Dermatitis': [
                'Identify and avoid triggers',
                'Use gentle, fragrance-free products',
                'Apply moisturizer twice daily',
                'Use topical corticosteroids if recommended',
                'Consider allergy testing'
            ],
            'Rosacea': [
                'Avoid known triggers (spicy food, alcohol, stress)',
                'Use gentle skincare products',
                'Apply broad-spectrum sunscreen daily',
                'Consider laser treatment',
                'Consult dermatologist for management'
            ]
        }
        
        return recommendations_db.get(condition, [
            'Consult with a dermatologist for personalized care'
        ])
    
    def train(self, training_data: np.ndarray, training_labels: np.ndarray, 
              epochs: int = 10, batch_size: int = 32):
        """
        Train the model on custom data
        
        Args:
            training_data: Array of preprocessed images (N, 224, 224, 3)
            training_labels: One-hot encoded labels (N, num_classes)
            epochs: Number of training epochs
            batch_size: Batch size for training
        """
        if not TENSORFLOW_AVAILABLE or not self.model:
            logger.error("TensorFlow not available for training")
            return
        
        logger.info(f"Starting training for {epochs} epochs...")
        history = self.model.fit(
            training_data,
            training_labels,
            epochs=epochs,
            batch_size=batch_size,
            validation_split=0.2,
            verbose=1
        )
        return history
    
    def save_model(self, save_path: str):
        """Save trained model"""
        if self.model:
            self.model.save(save_path)
            logger.info(f"Model saved to {save_path}")
        else:
            logger.warning("No model to save")
    
    def get_model_info(self) -> Dict:
        """Get information about the current model"""
        info = {
            'model_type': 'Convolutional Neural Network (CNN)',
            'input_size': self.input_size,
            'num_classes': len(self.classes),
            'classes': self.classes,
            'tensorflow_available': TENSORFLOW_AVAILABLE,
            'model_loaded': self.model is not None
        }
        
        if self.model:
            info['model_parameters'] = self.model.count_params()
            info['model_summary'] = str(self.model.summary())
        
        return info


# Utility functions for API integration

def analyze_base64_image(base64_str: str, model: SkinConditionModel) -> Dict:
    """
    Analyze image provided as base64 string
    
    Args:
        base64_str: Base64 encoded image string
        model: SkinConditionModel instance
        
    Returns:
        Analysis results
    """
    try:
        # Decode base64
        image_data = base64.b64decode(base64_str)
        image = Image.open(io.BytesIO(image_data))
        
        # Get prediction
        result = model.predict(image)
        return result
    
    except Exception as e:
        logger.error(f"Error analyzing base64 image: {e}")
        raise


def analyze_uploaded_file(file_path: str, model: SkinConditionModel) -> Dict:
    """
    Analyze uploaded image file
    
    Args:
        file_path: Path to uploaded image
        model: SkinConditionModel instance
        
    Returns:
        Analysis results
    """
    try:
        result = model.predict(file_path)
        return result
    
    except Exception as e:
        logger.error(f"Error analyzing file: {e}")
        raise


# Initialize global model instance
model_instance = None


def get_model() -> SkinConditionModel:
    """Get or initialize global model instance"""
    global model_instance
    if model_instance is None:
        model_instance = SkinConditionModel()
    return model_instance

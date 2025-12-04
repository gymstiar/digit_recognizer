from flask import Flask, render_template, request, jsonify
import numpy as np
from tensorflow.keras.models import load_model
from PIL import Image
import io
import base64
import re

app = Flask(__name__)

# Muat model yang sudah dilatih
model = load_model('model.h5')

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    # Ambil data gambar dari canvas
    image_data1 = request.form['image1']
    image_data2 = request.form['image2']
    
    # Fungsi untuk memproses satu gambar
    def process_image(image_data):
        image_data = re.sub('^data:image/.+;base64,', '', image_data)
        image = Image.open(io.BytesIO(base64.b64decode(image_data)))
        image = image.resize((28, 28)).convert('L')
        image_array = np.array(image)
        image_array = image_array.reshape(1, 28, 28, 1).astype('float32') / 255
        return image_array
    
    # Proses kedua gambar
    image_array1 = process_image(image_data1)
    image_array2 = process_image(image_data2)
    
    # Prediksi kedua digit
    prediction1 = model.predict(image_array1)
    prediction2 = model.predict(image_array2)
    
    predicted_digit1 = str(np.argmax(prediction1))
    predicted_digit2 = str(np.argmax(prediction2))
    
    return jsonify({
        'digit1': predicted_digit1,
        'digit2': predicted_digit2,
        'combined': predicted_digit1 + predicted_digit2
    })

if __name__ == '__main__':
    app.run(debug=True)
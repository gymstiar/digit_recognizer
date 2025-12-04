import numpy as np
from tensorflow.keras.datasets import mnist
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense
from tensorflow.keras.utils import to_categorical

# Muat dataset MNIST
(X_train, y_train), (X_test, y_test) = mnist.load_data()

# Preprocessing data
X_train = X_train.reshape(-1, 28, 28, 1).astype('float32') / 255
X_test = X_test.reshape(-1, 28, 28, 1).astype('float32') / 255
y_train = to_categorical(y_train, 10)
y_test = to_categorical(y_test, 10)

# Bangun model CNN sederhana
model = Sequential([
    Conv2D(32, (3, 3), activation='relu', input_shape=(28, 28, 1)),
    MaxPooling2D((2, 2)),
    Conv2D(64, (3, 3), activation='relu'),
    MaxPooling2D((2, 2)),
    Flatten(),
    Dense(128, activation='relu'),
    Dense(10, activation='softmax')
])

# Kompilasi model
model.compile(optimizer='adam', 
              loss='categorical_crossentropy', 
              metrics=['accuracy'])

# Latih model
print("Melatih model...")
model.fit(X_train, y_train, epochs=5, batch_size=64, validation_split=0.1)

# Evaluasi model
test_loss, test_acc = model.evaluate(X_test, y_test)
print(f'Akurasi Tes: {test_acc * 100:.2f}%')

# Simpan model ke file 'model.h5'
model.save('model.h5')
print("Model disimpan sebagai 'model.h5'")
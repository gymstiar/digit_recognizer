import h5py
with h5py.File('model.h5', 'r') as f:
    print("Struktur file:")
    f.visititems(lambda name, obj: print(name, type(obj)))
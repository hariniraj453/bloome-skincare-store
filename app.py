from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Small Python backend: serves the storefront and product catalogue.
PRODUCTS = [
    {"id": 1, "name": "Dew Drop Cleanser", "category": "Skincare", "price": 499, "tag": "BESTSELLER", "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"},
    {"id": 2, "name": "Rose Petal Toner", "category": "Skincare", "price": 599, "tag": "GENTLE CARE", "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"},
    {"id": 3, "name": "Cloud Nine Moisturizer", "category": "Skincare", "price": 749, "tag": "HYDRATING", "image": "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"},
    {"id": 4, "name": "Blossom Glow Serum", "category": "Skincare", "price": 899, "tag": "GLOW PICK", "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"},
    {"id": 5, "name": "Petal Soft Lip Tint", "category": "Makeup", "price": 399, "tag": "NEW", "image": "https://images.unsplash.com/photo-1585062093025-1f4b3c5c7f4d?w=700"},
    {"id": 6, "name": "Rosy Cheeks Blush", "category": "Makeup", "price": 549, "tag": "FAVOURITE", "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"},
    {"id": 7, "name": "Silk Finish Foundation", "category": "Makeup", "price": 999, "tag": "SOFT MATTE", "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700"},
    {"id": 8, "name": "Dreamy Eye Palette", "category": "Makeup", "price": 799, "tag": "LIMITED", "image": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=700"}
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/products")
def products():
    return jsonify(PRODUCTS)

if __name__ == "__main__":
    app.run(debug=True)

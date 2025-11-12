from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId  # ✅ For working with MongoDB ObjectIds

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Connect to MongoDB
client = MongoClient("mongodb://127.0.0.1:27017/")
db = client["mydatabase"]
collection = db["submissions"]

# Test route
@app.route('/')
def home():
    return jsonify({"message": "Flask server running with MongoDB!"})


# ✅ Save form data
@app.route('/submit', methods=['POST'])
def submit_form():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No data provided"}), 400

        required_fields = ["name", "email", "message"]
        missing = [field for field in required_fields if field not in data or not data[field].strip()]
        if missing:
            return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

        result = collection.insert_one({
            "name": data["name"].strip(),
            "email": data["email"].strip(),
            "message": data["message"].strip()
        })

        return jsonify({
            "message": "Data saved successfully!",
            "inserted_id": str(result.inserted_id)
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ✅ Fetch all data
@app.route('/data', methods=['GET'])
def get_data():
    records = list(collection.find({}, {"_id": 1, "name": 1, "email": 1, "message": 1}))
    for rec in records:
        rec["_id"] = str(rec["_id"])  # convert ObjectId to string
    return jsonify(records)


# ✅ DELETE a record by ID
@app.route('/delete/<id>', methods=['DELETE'])
def delete_record(id):
    try:
        result = collection.delete_one({"_id": ObjectId(id)})

        if result.deleted_count == 1:
            return jsonify({"message": "Record deleted successfully!"}), 200
        else:
            return jsonify({"error": "Record not found"}), 404

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)

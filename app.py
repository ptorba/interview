from flask import Flask, jsonify, request
import traceback
import json
import csv


app = Flask(__name__)

DB = {"data": list(csv.DictReader(open("db.csv")))}


@app.route("/")
def list():
    return jsonify(DB)


@app.route("/save", methods=["POST"])
def save():
    """
    Replaces whole DB with new one
    """
    try:
        body = request.get_json()
        DB["data"] = body["data"]
        return jsonify({"status": "success"})
    except Exception as e:
        return jsonify({"status": "error", "message": traceback.format_exc()}), 500

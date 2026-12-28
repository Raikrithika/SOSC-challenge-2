from flask import Flask, request, jsonify, send_from_directory
import urllib.request
import urllib.error
import json

app = Flask(__name__)

# Display the FirstFix website
@app.route("/")
def home():
    return send_from_directory(".", "index.html")


# Load CSS and JavaScript files
@app.route("/style.css")
def css():
    return send_from_directory(".", "style.css")


@app.route("/script.js")
def javascript():
    return send_from_directory(".", "script.js")

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json(silent=True) or {}
    error_text = data.get("error", "").strip()

    if not error_text:
        return jsonify({"explanation": "Please enter a Git error."}), 400

    prompt = f"""
You are FirstFix, a beginner-friendly Git error assistant.

Analyze the following user input:

{error_text}

Instructions:

1. If it is a Git error, explain it in simple English.
2. If it is an unfamiliar Git error, independently identify
   its meaning, causes and possible solutions.
3. Do not depend on a predefined list of Git errors.
4. Give step-by-step solutions.
5. Provide relevant Git terminal commands.
6. If the input is random text or not a Git error,
   clearly tell the user that it is not a recognizable Git error.
7. Never invent commands or pretend random text is a Git error.

Use this format:

Meaning:
Cause:
Solution:
Terminal Commands:
"""

    payload = {
        "model": "qwen3.5:2b",
        "prompt": prompt,
        "stream": False
    }

    try:
        req = urllib.request.Request(
            "http://localhost:11434/api/generate",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"}
        )

        with urllib.request.urlopen(req, timeout=600) as response:
            result = json.loads(response.read().decode("utf-8"))
            print("OLLAMA RESPONSE:",result.get("response"))

        return jsonify({
            "explanation": result.get("response", "No explanation received.")
        })

    except Exception as e:
        return jsonify({"explanation": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
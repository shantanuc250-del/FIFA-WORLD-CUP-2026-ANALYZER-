from flask import Flask, render_template, jsonify, request

from api.scorers import get_scorers
from api.teams import get_teams
from api.dashboard import get_dashboard
from api.chatbot import ask_ai
from api.predictor import predict_match
from api.live import live_matches
from api.worldcupcenter import get_worldcup_center

app = Flask(__name__)


# ==========================
# HOME
# ==========================

@app.route("/")
def home():
    return render_template("index.html")


# ==========================
# DASHBOARD
# ==========================

@app.route("/api/dashboard")
def api_dashboard():
    return jsonify(get_dashboard())


# ==========================
# SCORERS
# ==========================

@app.route("/api/scorers")
def api_scorers():
    return jsonify(get_scorers())


# ==========================
# TEAMS
# ==========================

@app.route("/api/teams")
def api_teams():
    return jsonify(get_teams())


# ==========================
# MATCH PREDICTOR
# ==========================

@app.route("/api/predict", methods=["POST"])
def api_predict():

    data = request.get_json()

    team1 = data.get("team1")
    team2 = data.get("team2")

    result = predict_match(team1, team2)

    return jsonify(result)


# ==========================
# LIVE MATCHES
# ==========================

@app.route("/api/live")
def api_live():
    return jsonify(live_matches())


# ==========================
# WORLD CUP CENTER
# ==========================

@app.route("/api/worldcupcenter")
def api_worldcupcenter():
    return jsonify(get_worldcup_center())


# ==========================
# GEMINI AI CHATBOT
# ==========================

@app.route("/api/chat", methods=["POST"])
def api_chat():

    data = request.get_json()

    question = data.get("message", "")

    answer = ask_ai(question)

    return jsonify({
        "answer": answer
    })


# ==========================
# RUN APP
# ==========================

if __name__ == "__main__":
    app.run(debug=True)
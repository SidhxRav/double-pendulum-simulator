from flask import Flask, render_template
from flask_socketio import SocketIO
import numpy as np

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret'
socketio = SocketIO(app, cors_allowed_origins="*")

@app.route('/')
def index():
    return render_template('index.html')

# get data from the javascript
@socketio.on("startsim")
def handle_sim(data):
    g = data.get('gravity')
    m1 = data.get('m1')
    m2 = data.get('m2')
    r1 = data.get('r1')
    r2 = data.get('r2')
    theta1 = data.get('theta1')
    theta2 = data.get('theta2')
    steps_per_frame = 300
    thetadot1 = 0
    thetadot2 = 0
    dt = 0.0001
    energies = []
    maxlim = r1+r2+(0.1*(r1+r2))
    minlim = -maxlim

    state = np.array([theta1,theta2,thetadot1,thetadot2])
    thetainitial1 = theta1
    thetaintial2 = theta2
    print(f"\n[SOCKETIO RECEIVED] Gravity: {g}, M1: {m1}kg, M2: {m2}kg, R1: {r1}m, R2: {r2}m, Angle 1: {theta1}°, Angle 2: {theta2}°")


if __name__ == '__main__':
    socketio.run(app, debug=True)
    
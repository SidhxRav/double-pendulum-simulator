// intialise socket io connection for python backend
const socket = io();

socket.on('connect',function() {
    console.log('Connected to python flask over socketio ')
})

// Activate cool sidebar ;)
document.getElementById('sidebarbtn').addEventListener('click', function() {
    document.getElementById('app').classList.toggle('collapsed')
})
function lazy(id) {
    return parseFloat(document.getElementById(id).value);
};

// Calculate button and gain variable data note, this method does not allow for instant change in the pendulum (no live changing that you may want to see with a slider, however this is for when slider is not active)
document.getElementById("Calculate").addEventListener('click',function(){
    const dpData = { // dp stands for double pendulum :D
        gravity: lazy('planet'),
        m1: lazy('m1'),
        m2: lazy('m2'),
        r1: lazy('r1'),
        r2: lazy('r2'),
        theta1: lazy('theta1'),
        theta2: lazy('theta2')

    };

    console.log('Sending to python', dpData); // checking if its working so far
    //send data to python using socket connection
    socket.emit('startsim', dpData);
});
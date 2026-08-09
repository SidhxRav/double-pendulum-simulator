document.getElementById('sidebarbtn').addEventListener('click', function() {
    document.getElementById('app').classList.toggle('collapsed')
})
const canvas = document.getElementById('Canvas')
const ctx = canvas.getContext('2d')

//set up canvas
function SizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth
    canvas.height = canvas.parentElement.clientHeight
}

SizeCanvas()
window.addEventListener('resize',SizeCanvas) // This resizes the canvas everytime the window is changed (ie size)

//DRAWING
function drawPendulum(x1,x2,y1,y2) {
    ctx.clearRect(0,0,canvas.width,canvas.height)

    const cx = canvas.width/2 //sets the pivot of the width of the canvas
    const cy = canvas.height/3 // places the pivot slightly above the centre of the canvas
    const scale = 100 //ppm (pixels per metre) ill change this after but ceebs rn so imma hard code it ***REMEMBER CHANGE THIS LATER***

    const px1 = cx + (x1 * scale)
    const py1 = cx - (y1 * scale) //The ys are negative as in jsthe y axis actually increases in the negative direction
    const px2 = cx + (x2 * scale)
    const py2 = cx - (y2 * scale)

    // Draw the pendulum arms
    ctx.strokeStyle = "#185cb5"
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(cx,cy)
    ctx.lineTo(px1,py1)
    ctx.lineTo(px2,py2)
    ctx.stroke()

    //Pivot
    ctx.fillStyle = "#1c1e99"
    ctx.beginPath()
    ctx.beginPath()
    ctx.arc(cx,cy,6,0,Math.PI * 2) // For those who dont know a circle is 2π radians but u probably knew that -_-
    ctx.fill()
    //Mass 1
    ctx.fillStyle = "#1c1e99"
    ctx.beginPath()
    ctx.beginPath()
    ctx.arc(px1,py1,6,0,Math.PI * 2) // For those who dont know a circle is 2π radians but u probably knew that -_-
    ctx.fill()
    //Mass 2
    ctx.fillStyle = "#1c1e99"
    ctx.beginPath()
    ctx.beginPath()
    ctx.arc(px2,py2,6,0,Math.PI * 2) // For those who dont know a circle is 2π radians but u probably knew that -_-
    ctx.fill()
}

drawPendulum(0.5,0.8,0.9,1.5)
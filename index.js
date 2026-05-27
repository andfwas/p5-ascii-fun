// let density = "  @#W$9876543210?!abc;:+=-,._ "
let density = "#X/[=-;\":'. "
let video
let asciiDiv


function setup() {
  noCanvas()
  video = createCapture(VIDEO)
  video.size(96, 96)
  video.style('display', 'none');
  asciiDiv = createDiv()
  asciiDiv.class('ascii-div')
}

function logImage() {
  let image = []
  let imageLines = asciiDiv.html().split(/\<br\>/g)
  imageLines.forEach(x => {
    let row = x.replace(/\&nbsp;/g, ' ').split('').join(' ')
    image.push(row)
  })
  image.forEach(x => console.log(x))
}

function draw() {
  video.loadPixels()
  let asciiImage = ''
  for (let i = 0; i < video.width; i++) {
    for (let j = 0; j < video.height; j++) {
      const pixelIndex = (j + i * video.width) * 4
      const r = video.pixels[pixelIndex + 0]
      const g = video.pixels[pixelIndex + 1]
      const b = video.pixels[pixelIndex + 2]
      const avg = (r + g + b) / 3
      const len = density.length
      const charIndex = floor(map(avg, 0, 255, len, 0))
      const ascii = density.charAt(charIndex*2)
      if (ascii.trim() != '') {
        asciiImage += ascii
      } else {
        asciiImage += '&nbsp;'
      }
    }
    asciiImage += '</br>'
  }
  if (mouseIsPressed == true) {
    mouseIsPressed = false
    logImage()
  }
  asciiDiv.html(asciiImage)
}
function Slider(selector, config) {
  this.container = document.querySelector(selector)

  this.slides = this.container.querySelector('.slides')

  this.images = this.container.querySelectorAll('img')

  this.index = 0

  this.config = {
    interval: 3000,
    showDots: true,

    ...config,
  }

  this.init()
}

Slider.prototype.init = function () {
  this.createControls()

  this.createDots()

  this.startAuto()
}

Slider.prototype.createControls = function () {
  let prev = document.createElement('button')

  prev.innerText = '<'

  prev.className = 'prev'

  let next = document.createElement('button')

  next.innerText = '>'

  next.className = 'next'

  this.container.append(prev, next)

  prev.onclick = () => this.prev()

  next.onclick = () => this.next()
}

Slider.prototype.createDots = function () {
  if (!this.config.showDots) return

  let dots = document.createElement('div')

  dots.className = 'dots'

  this.images.forEach((_, i) => {
    let dot = document.createElement('div')

    dot.className = 'dot'

    if (i === 0) dot.classList.add('active')

    dot.onclick = () => {
      this.index = i

      this.update()
    }

    dots.append(dot)
  })

  this.container.append(dots)

  this.dots = dots.children
}

Slider.prototype.update = function () {
  this.slides.style.transform = `translateX(-${this.index * 800}px)`

  if (this.dots) {
    ;[...this.dots].forEach((dot) => {
      dot.classList.remove('active')
    })

    this.dots[this.index].classList.add('active')
  }
}

Slider.prototype.next = function () {
  this.index++

  if (this.index >= this.images.length) {
    this.index = 0
  }

  this.update()
}

Slider.prototype.prev = function () {
  this.index--

  if (this.index < 0) {
    this.index = this.images.length - 1
  }

  this.update()
}

Slider.prototype.startAuto = function () {
  setInterval(() => {
    this.next()
  }, this.config.interval)
}

function TouchSlider(selector, config) {
  Slider.call(this, selector, config)
}

TouchSlider.prototype = Object.create(Slider.prototype)

TouchSlider.prototype.constructor = TouchSlider

new TouchSlider('#slider1', {
  interval: 2000,
})

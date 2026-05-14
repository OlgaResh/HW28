class SliderClass {
  constructor(selector, config = {}) {
    this.container = document.querySelector(selector)

    this.slides = this.container.querySelector('.slides')

    this.images = this.container.querySelectorAll('img')

    this.index = 0

    this.config = {
      interval: 2500,

      pauseOnHover: true,

      ...config,
    }

    this.init()
  }

  init() {
    this.createControls()

    this.createDots()

    this.start()

    this.hoverPause()
  }

  createControls() {
    let prev = document.createElement('button')

    prev.className = 'prev'

    prev.innerText = '<'

    let next = document.createElement('button')

    next.className = 'next'

    next.innerText = '>'

    this.container.append(prev, next)

    prev.onclick = () => this.prev()

    next.onclick = () => this.next()
  }

  createDots() {
    let dots = document.createElement('div')

    dots.className = 'dots'

    this.images.forEach((_, i) => {
      let dot = document.createElement('div')

      dot.className = 'dot'

      if (i === 0) {
        dot.classList.add('active')
      }

      dot.onclick = () => {
        this.index = i

        this.update()
      }

      dots.append(dot)
    })

    this.container.append(dots)

    this.dots = dots.children
  }

  update() {
    this.slides.style.transform = `translateX(-${this.index * 800}px)`

    if (this.dots) {
      Array.from(this.dots).forEach((dot) => {
        dot.classList.remove('active')
      })

      this.dots[this.index].classList.add('active')
    }
  }

  next() {
    this.index++

    if (this.index >= this.images.length) {
      this.index = 0
    }

    this.update()
  }

  prev() {
    this.index--

    if (this.index < 0) {
      this.index = this.images.length - 1
    }

    this.update()
  }

  start() {
    this.timer = setInterval(() => {
      this.next()
    }, this.config.interval)
  }

  hoverPause() {
    if (!this.config.pauseOnHover) return

    this.container.addEventListener(
      'mouseenter',

      () => clearInterval(this.timer)
    )

    this.container.addEventListener(
      'mouseleave',

      () => this.start()
    )
  }
}

new SliderClass('#slider2', {
  interval: 3000,

  pauseOnHover: true,
})

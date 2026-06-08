import './Heading.scss'

class Heading{
    render(){
        const heading = document.createElement('h1')
        heading.innerHTML = 'Hello webpack tutorial !'
        heading.classList.add('gray-heading')
        const bocy = document.querySelector('body')
        bocy.append(heading)
    }
}

export default Heading
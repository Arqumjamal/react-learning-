import React from'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'


function MyAoo(){
  return(
    <div>
      <h1>Custom App!</h1> 
    </div>
  )
}

/*
const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click me to visit Google'
};
*/


const anotherElement =(
  <a href ="https://google.com" target='_blank'>Visit google </a>
)

const anotherUSer ="chai aur react"
const reactElement = React.createElement(
  'a',
  {href:'https://google.com',target:'_blank'},
  'click me to visit google',
  anotherUSer
)

ReactDOM.createRoot(document.getElementById('root')).
render(
          reactElement

)
import React from 'react'

function Box(props) {
    console.log(props);
  return (
   < div>
    <div className='box'>
        <h1>{props.title}</h1>
        <img src={props.item && props.item.img} />
        <h2>{props.result}</h2>    
    </div>
    
</div>
  )
}

export default Box
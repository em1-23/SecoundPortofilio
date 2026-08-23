import React from 'react'

function Tech(NOX) {
  let Src = `src/Photes/${NOX.SRC}.svg`
  return (
    <div className='Tech'>
      <img src={Src} alt={NOX.NameOfTech} className='TechImg' />
      <h3>{NOX.NameOfTech}</h3>
    </div>
  )
}

export default Tech
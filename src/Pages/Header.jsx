import React from 'react'
import { imgUrl } from '../imgs.js'

function Header() {
  let NameOfUser;
  if(localStorage.Name === "" || localStorage.Name === undefined){
    let NameOfUser = ""
  }else{
    NameOfUser = `Hello Again ${localStorage.Name}`
  }
  return (
    <div className='Header Section'>
      <div className="CheckBox">
        <input type="checkbox" id='CheckBox' />
        <label htmlFor="CheckBox" className='Ciricle'></label>
        <label htmlFor="CheckBox" className='Ciricle2'></label>
      </div><br />
      <span className="Logo">PORTOFOLIO</span><br />
      <ul className='List'>
        <li><a href="#About">About Me</a></li>
        <li><a href="#ProjectsAndExp">Projects</a></li>
        <li><a href="#Tech">Tech Used</a></li>
        <li><a href="#BuiltWebsite">Ask For Website</a></li>
        <li><a href="#Footer">My Information</a></li>
      </ul>
      <div className="Ciricle Outline"></div>
      <div className="Sqare"></div>
      <img src={imgUrl('src/Photes/IMG.png')} alt="NOX's" className='HeaderImg' />
      <div className="Date">1 - 9 - 2009</div>
      <a className="Button WhoMe" href="#About">{'>'}</a>
      <h2 className='Description InlineBlock'>NOX</h2>
      <h3 className="NameOfUser">{NameOfUser}</h3>
    </div>
  )
}

export default Header

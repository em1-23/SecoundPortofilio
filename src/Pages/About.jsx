import React from 'react'
import { imgUrl } from '../imgs.js'
import ProjectCard from './ProjectCard.jsx'

function About() {
  return (
    <div className='Section About' id='About'>
      <div className="SectionAlpha">
        <img src={imgUrl('src/Photes/IMG.png')} alt="Nox's Photo" className='Img' />
        <div className="Sqare AboutSqare"></div>
        <div className="Social">
          <div className="QrCode">
            <img src={imgUrl('src/Photes/qrcode_github.com.png')} alt="Github QrCode" className='QrCodeG' />
          </div>
          <ul className="SocialContact">
            <h3>let's Work Together</h3>
            <li>✉️ melngar650@gmail.com</li>
            <li>📞 +201027680112</li>
            <li>📍 MeetMyamon - Gharbia</li>
            <li><a target='_blank' href="https://linkedin.com/in/mahmoudahmedelngar01027680112/">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="SectionBravo">
        <h3 className='SpecialHead'>" Hello .</h3>
        <p>
          My Name Is <span className="Logo">Mahmoud ELnagar</span> My Work Is A Full Stack Developer <br />
          But Now I A FrontEnd Developer With React.Js <span className="SpecialName"> JSX </span> And Now I Study React.Ts <span className='SpecialName'> TSX </span> <br />
          Work In <span className="SpecialName">VS Code</span> Use JavaScript As A Languish For My Websites <br />
          <div className="SectionCharli">
            <div className="Education">
              <span className='BottomOne'>Education</span>
              <p>
                Studied In High School (2024 - 2027) <br />
                Learn Coding In 2023 With Python Then JavaScript 2025 Then Now TypeScript 2026 <br />
              </p>
            </div>
            <div className="ItemsUsed">
              <span className='BottomOne'>Items Used</span>
              <div className="ItemsIcons">
                <img src={imgUrl('src/Photes/VSCode.svg')} alt='Visaul Studio Code' className="SvgIcon" />
                <img src={imgUrl('src/Photes/Figma.svg')} alt='Figma' className="SvgIcon" />
                <img src={imgUrl('src/Photes/Git.svg')} alt='Git' className="SvgIcon" />
                <img src={imgUrl('src/Photes/Gitlab.svg')} alt='GitLab' className="SvgIcon" />
                <img src={imgUrl('src/Photes/Docker.svg')} alt='Docker' className="SvgIcon" />
              </div>
            </div>
            <a href="#ProjectsAndExp" className="Button SeeProjects">{'>'}</a>
          </div>
        </p>
      </div>
    </div>
  )
}

export default About

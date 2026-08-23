import React, { useState } from 'react'
import emailjs from '@emailjs/browser'

function BuiltWebsite() {
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [userPassword, setUserPassword] = useState("")
  const [number, setNumber] = useState("")
  const [massage, setMassage] = useState("")
  const [job, setJob] = useState("")
  const [accept, setAccept] = useState("")
  const [isSending, setIsSending] = useState(false)

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || import.meta.env.EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || import.meta.env.EMAILJS_PUBLIC_KEY

  function Check() {
    if (
      accept === "I Accept" ||
      accept === "Agree" ||
      accept === "agree" ||
      accept === "I Agree" ||
      accept === "i agree"
    ) {
      localStorage.setItem("Name", userName)
      return true
    } else {
      alert("You Must To Write I Agree")
      return false
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!Check()) return

    if (!serviceId || !templateId || !publicKey) {
      alert("EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in the .env file, then restart the app.")
      return
    }

    setIsSending(true)

    const templateParams = {
      user_name: userName,
      user_email: userEmail,
      user_number: number,
      job_type: job,
      accept: accept,
      message: massage,
      reply_to: userEmail,
      subject: `Website Request from ${userName || "Customer"}`
    }

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey)
      alert("Your message has been sent successfully!")
      setUserName("")
      setUserEmail("")
      setNumber("")
      setMassage("")
      setJob("")
      setAccept("")
    } catch (error) {
      console.error("EmailJS send failed:", error)
      alert("Failed to send message. Please try again or contact me directly.")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className='Section BuiltWebsite' id='BuiltWebsite'>
      <span className="Logo">Built Your Website</span><br />
      <p className="Description">
        I Need all Information listed below from you, but you must agree to my Terms and Conditions So That The Site Can Prepared For You.
        <span className='Calm'>Reed It Carfuly</span>
      </p><br />

      <div className='WebsiteForm'>
        <div className="Styl Terms" style={{ gridArea: "Terms" }}>
          <span className="SpecialName">Terms</span>
          <p className='TermsIn'>
            All Your Right Are Saved By MNE ©️ 2026 <br />
            You Can Choose Your Style Of The Website <br />
            The Rules : <br />
            <ul>
              <li>You Have A 3 Monthes For The Support Team Then You Must Subscripe For It</li>
              <li>You have A Month Free In The Cloud Then You Must Pay It Or Subscripe For It</li>
              <li>The Only Platform Accept For You To Sent The Problem Is Whatsapp Or Telegram Or Email Else That I Don't Have</li>
              <li>You have All Right To Edit The Code After You Get The App And This Thing Are Ends After Week From You Get Your Website</li>
              <li>All My Payment Is In Egypt With BankMisr Or Fawry Or InstaPay Or PayPal Or Vodafone Chase Or Grey Else It I Don't Accept</li>
              <li>If You Need A Website From Zero From One Word Like Bussiens I Will Create The Ui/Ux And All Of Logo But The Price Will Be Alot</li>
              <li>If Who Order A Company You Can Hier Me After The Website Ends But Like A Support Serves For Website And There Are Alot Of Pros You Will Take it From Me </li>
              <li>If You Need To Hire Me Go To This Link Just <a href="" className='aText'>Hire Me</a></li>
              <li>You Choose Your Website Type And I Will Use Every Thing In My Mind To Make Your Idea Real</li>
              <li>I Built My Websites As A FullStuck Developer That Mean The Price Must To Be Hieght But You Can Say What I Must To Be</li>
              <li>Don't Ask Me About My Tech Becouse You See It Alerady</li>
              <li>I Only Use The Tech You See It But It Was More Like Python And Sqlite3 And Another But The Tech Section Will Not Accept It</li>
            </ul>
            The Price Are Desided Of The Work Time And Work Quality And Work Type <br />
            MahmoudElnagar-NOX -- <span className="SpecialName">Full Stack Web Developer</span> -- To Hire Just <span className="SpecialName">Frontend Developer</span>
            <br /> melngar650@gamil.com
          </p>
        </div>

        <div className="Styl Information" style={{ gridArea: "Form" }}>
          <span className="SpecialName">Information</span>
          <form className='Form' onSubmit={handleSubmit}>
            <input type="text" onChange={(e) => setUserName(e.target.value)} value={userName} className="box" placeholder='Your Name' />
            <br /><input onChange={(e) => setUserEmail(e.target.value)} value={userEmail} type="email" className="box" placeholder='Your Email' />
            <br /><input onChange={(e) => setNumber(e.target.value)} value={number} type="tel" className="box" placeholder='Your Whatsapp Number' />
            <br /><textarea onChange={(e) => setMassage(e.target.value)} value={massage} cols="30" className='box message' placeholder='Your Detials' rows="15"></textarea>
            <br /><input onChange={(e) => setJob(e.target.value)} value={job} type="text" className="box" placeholder='Set Full Stack , Frontend ' />
            <br /><input onChange={(e) => setAccept(e.target.value)} value={accept} type="text" className="box" placeholder='Just Write I Accept' />
            <br /><input type='submit' value={isSending ? "Sending..." : "Send It"} className="box Submit" disabled={isSending} />
          </form>
        </div>
      </div>
    </div>
  )
}

export default BuiltWebsite
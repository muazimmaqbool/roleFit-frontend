import React from 'react'

const Home = () => {
  return (
    <main className="home">

      {/* left side */}
      <div className="left">
        <textarea name="jobDescription" id="jobDescription" placeholder="Enter job description here..."></textarea>
      </div>

      {/* right side */}
      <div className="right">
        {/* for resume */}
        <div className="input-group">
            <label htmlFor="resume">Upload Resume</label>
            <input type="file" name="resume" id="resume" accept='.pdf'/>
        </div>
        <div className="input-group">
            <label htmlFor='selfDescription'>Self Description</label>
            <textarea className='selfDescription' id='selfDescription' placeholder='Describe yourself in a few sentences...'></textarea>
        </div>
        <button className='generate-btn'>Generate Interview Report</button>
      </div>
      
    </main>
  )
}

export default Home
import { useState, useEffect, useRef } from 'react'
import councilImage from './assets/council.png'
import blushImage from './assets/blush.png'
import bgImage from './assets/bg.jpg'
import './App.css'

function App() {
  const [isAnimating, setIsAnimating] = useState(false)
  const [showText, setShowText] = useState(false)
  const [showSecondPage, setShowSecondPage] = useState(false)
  const [isSecondAnimating, setIsSecondAnimating] = useState(false)
  const [showThirdPage, setShowThirdPage] = useState(false)
  const [showBlush, setShowBlush] = useState(false)
  const [showEmoji, setShowEmoji] = useState(false)
  const [isThirdAnimating, setIsThirdAnimating] = useState(false)
  const [showFourthPage, setShowFourthPage] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })

  // Question flow states
  const [questionStage, setQuestionStage] = useState(1)
  const [dateAccepted, setDateAccepted] = useState(false)
  const [areYouSureList, setAreYouSureList] = useState([])

  const noButtonRef = useRef(null)
  const questionsEndRef = useRef(null)

  const firstText = "Sup Vannssss"
  const secondText = "The council has decided to ask you..."
  const thirdText = "FOR A DAAATTTEEE !!!"
  const words = secondText.split(' ')

  useEffect(() => {
    if (questionsEndRef.current) {
      questionsEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [areYouSureList.length])

  const handleMouseMove = (e) => {
    if (!noButtonRef.current || questionStage !== 1) return

    const noBtn = noButtonRef.current
    const btnRect = noBtn.getBoundingClientRect()
    const btnWidth = btnRect.width
    const btnHeight = btnRect.height

    const btnCenterX = btnRect.left + btnWidth / 2
    const btnCenterY = btnRect.top + btnHeight / 2

    const mouseX = e.clientX
    const mouseY = e.clientY

    const distance = Math.sqrt(
      Math.pow(mouseX - btnCenterX, 2) + Math.pow(mouseY - btnCenterY, 2)
    )

    const minDistance = 200
    const safeMargin = 100 // Keep button this far from edges
    const initialOffsetX = 150

    if (distance < minDistance) {
      const angle = Math.atan2(btnCenterY - mouseY, btnCenterX - mouseX)
      const moveDistance = (minDistance - distance) * 0.8

      let newX = noPosition.x + Math.cos(angle) * moveDistance
      let newY = noPosition.y + Math.sin(angle) * moveDistance

      // Define safe boundaries (keeping button well away from edges)
      const minX = -(window.innerWidth / 2 - initialOffsetX) + safeMargin
      const maxX = (window.innerWidth / 2 - initialOffsetX) - safeMargin
      const minY = -(window.innerHeight / 2) + safeMargin
      const maxY = (window.innerHeight / 2) - safeMargin

      // Check if button would be cornered (hitting boundary limits)
      const wouldHitLeftOrRight = newX <= minX || newX >= maxX
      const wouldHitTopOrBottom = newY <= minY || newY >= maxY
      const isCornered = wouldHitLeftOrRight && wouldHitTopOrBottom

      if (isCornered && distance < 120) {
        // Button is cornered and mouse is very close - teleport to opposite area
        newX = -noPosition.x * 0.8
        newY = -noPosition.y * 0.8

        // Make sure teleport destination is also within bounds
        newX = Math.max(minX, Math.min(maxX, newX))
        newY = Math.max(minY, Math.min(maxY, newY))
      } else {
        // Normal clamping to boundaries
        newX = Math.max(minX, Math.min(maxX, newX))
        newY = Math.max(minY, Math.min(maxY, newY))
      }

      setNoPosition({ x: newX, y: newY })
    }
  }

  const handleFirstYes = () => {
    setQuestionStage(2)
  }

  const handleSecondYes = () => {
    setDateAccepted(true)
  }

  const handleSecondNo = () => {
    setQuestionStage(3)
    setAreYouSureList([{ id: 1, answered: false }])
  }

  const handleSureYes = (id) => {
    setAreYouSureList(prev => [
      ...prev.map(q => q.id === id ? { ...q, answered: true, answer: 'yes' } : q),
      { id: prev.length + 1, answered: false }
    ])
  }

  const handleSureNo = () => {
    setDateAccepted(true)
  }

  useEffect(() => {
    setShowText(true)

    const timer = setTimeout(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setShowSecondPage(true)

        setTimeout(() => {
          setIsSecondAnimating(true)
          setTimeout(() => {
            setShowThirdPage(true)
            setTimeout(() => {
              setShowBlush(true)
              setTimeout(() => {
                setShowEmoji(true)
                setTimeout(() => {
                  setIsThirdAnimating(true)
                  setTimeout(() => {
                    setShowFourthPage(true)
                  }, 400)
                }, 2000)
              }, 1000)
            }, 1000)
          }, 400)
        }, 3000)
      }, 300)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="app-container">
      {/* YouTube Music Player - Fixed top right */}
      <div className="youtube-player" >
        <div className="youtube-wrapper">
          <iframe
            src="https://www.youtube.com/embed/s2LIrbK1tSA?si=WN9vyB8z7KUgA1pN&start=49&autoplay=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>

      {/* Fourth page - revealed after third slides right */}
      <div
        className="fourth-layer"
        onMouseMove={questionStage === 1 ? handleMouseMove : undefined}
        style={{ backgroundImage: `url(${bgImage})` }}
      >

        {/* Success Screen */}
        {dateAccepted && (
          <div className="success-content">
            <h2 className="success-text">YAAAY!! 🎉💕</h2>
            <p className="success-subtext">See you on Feb 14th! 🥰</p>
          </div>
        )}

        {/* Screen 1: Are you available? - Full screen, no container */}
        {!dateAccepted && questionStage === 1 && (
          <>
            <h2 className={`fullscreen-question ${showFourthPage ? 'visible' : ''}`}>
              Are you available this valentines 🥀?
            </h2>

            <div className={`fullscreen-options ${showFourthPage ? 'visible' : ''}`}>
              <label className="option-label yes-option" onClick={handleFirstYes}>
                <input type="radio" name="available" value="yes" />
                <span className="option-text">Yes</span>
              </label>
            </div>

            {/* No button - moves freely across screen */}
            <label
              className={`option-label no-option runaway-free ${showFourthPage ? 'visible' : ''}`}
              ref={noButtonRef}
              style={{
                transform: `translate(calc(-50% + ${noPosition.x}px), calc(-50% + ${noPosition.y}px))`,
                transition: 'transform 0.15s ease-out'
              }}
            >
              <input type="radio" name="available" value="no" disabled />
              <span className="option-text">No</span>
            </label>
          </>
        )}

        {/* Screen 2+: Date question and Are you sure list */}
        {!dateAccepted && questionStage >= 2 && (
          <div className="questions-list">
            {/* Question 2: Date request */}
            <div className={`question-item visible ${questionStage > 2 ? 'compact' : ''}`}>
              <h2 className="question-text">
                Oh thasss noice !!
              </h2>
              <p className="question-subtext">
                So, with no malice in my heart and all respect, would you like to go on a date with me on feb 14th 👉👈 ?
                <div>
                  To know why we should hangout together{' '}
                  <a
                    href="/reasons.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="click-here-link"
                  >
                    click here
                  </a>
                </div>
              </p>
              {questionStage === 2 && (
                <div className="options-container">
                  <label className="option-label yes-option" onClick={handleSecondYes}>
                    <input type="radio" name="date" value="yes" />
                    <span className="option-text">Yes</span>
                  </label>
                  <label className="option-label no-option-normal" onClick={handleSecondNo}>
                    <input type="radio" name="date" value="no" />
                    <span className="option-text">No</span>
                  </label>
                </div>
              )}
              {questionStage > 2 && (
                <p className="answered-text declined">You said no... 😢</p>
              )}
            </div>

            {/* Are you sure? questions - stacking list */}
            {areYouSureList.map((question) => (
              <div
                key={question.id}
                className={`question-item visible ${question.answered ? 'compact' : ''}`}
              >
                <h2 className="question-text">
                  Are you Sure? 🥺
                </h2>
                {!question.answered ? (
                  <div className="options-container">
                    <label className="option-label unsure-option" onClick={() => handleSureYes(question.id)}>
                      <input type="radio" name={`sure-${question.id}`} value="yes" />
                      <span className="option-text">Yes, I'm sure</span>
                    </label>
                    <label className="option-label accept-option" onClick={handleSureNo}>
                      <input type="radio" name={`sure-${question.id}`} value="no" />
                      <span className="option-text">No, I accept the date</span>
                    </label>
                  </div>
                ) : (
                  <p className="answered-text declined">You said you're sure... 💔</p>
                )}
              </div>
            ))}

            <div ref={questionsEndRef} />
          </div>
        )}
      </div>

      {/* Third page - slides right */}
      <div className={`third-layer ${isThirdAnimating ? 'slide-right' : ''}`}>
        <div className="third-page-content">
          <p className="third-text">
            {thirdText.split('').map((char, index) => (
              <span
                key={index}
                className={`letter ${showThirdPage ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
          <img
            src={blushImage}
            alt="Blush"
            className={`blush-image ${showBlush ? 'visible' : ''}`}
          />
        </div>
        <span className={`shy-emoji ${showEmoji ? 'visible' : ''}`}>
          👉👈
        </span>
      </div>

      {/* Second page layer */}
      <div className={`second-layer ${isSecondAnimating ? 'animate' : ''}`}>
        <div className="yellow-gradient-bg">
          <div className="gradient-spot spot-1"></div>
          <div className="gradient-spot spot-2"></div>
          <div className="gradient-spot spot-3"></div>
        </div>
        <div className="second-page-content">
          <img
            src={councilImage}
            alt="The Council"
            className={`council-image ${showSecondPage ? 'visible' : ''}`}
          />
          <p className="council-text">
            {words.map((word, index) => (
              <span
                key={index}
                className={`word ${showSecondPage ? 'visible' : ''}`}
                style={{ animationDelay: `${0.5 + index * 0.2}s` }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>
        <div className="horizontal-split-mask">
          <div className="mask-top"></div>
          <div className="mask-bottom"></div>
        </div>
      </div>

      {/* First page - vertical split overlay */}
      <div className={`split-overlay ${isAnimating ? 'animate' : ''}`}>
        <div className="split-left">
          <span className="split-text">
            {firstText.split('').map((char, index) => (
              <span
                key={index}
                className={`letter ${showText ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </span>
        </div>
        <div className="split-right">
          <span className="split-text">
            {firstText.split('').map((char, index) => (
              <span
                key={index}
                className={`letter ${showText ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}

export default App

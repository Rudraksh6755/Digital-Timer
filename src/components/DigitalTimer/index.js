import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    isRunning: false,
    timeElapsed: 0,
    timerLimit: 25,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onClickStartOrPause = () => {
    const {isRunning} = this.state

    if (isRunning) {
      clearInterval(this.timerId)
    } else {
      this.timerId = setInterval(this.updateTimer, 1000)
    }

    this.setState(prevState => ({
      isRunning: !prevState.isRunning,
    }))
  }

  updateTimer = () => {
    const {timeElapsed, timerLimit} = this.state
    const totalTimeInSeconds = timerLimit * 60

    if (timeElapsed < totalTimeInSeconds) {
      this.setState(prevState => ({
        timeElapsed: prevState.timeElapsed + 1,
      }))
    } else {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    }
  }

  onClickReset = () => {
    clearInterval(this.timerId)
    this.setState({
      isRunning: false,
      timeElapsed: 0,
      timerLimit: 25,
    })
  }

  onIncrement = () => {
    this.setState(prevState => ({
      timerLimit: prevState.timerLimit + 1,
    }))
  }

  onDecrement = () => {
    const {timerLimit} = this.state
    if (timerLimit > 1) {
      this.setState(prevState => ({
        timerLimit: prevState.timerLimit - 1,
      }))
    }
  }

  getFormattedTime = () => {
    const {timeElapsed, timerLimit} = this.state
    const totalSeconds = timerLimit * 60
    const remainingSeconds = totalSeconds - timeElapsed

    const minutes = Math.floor(remainingSeconds / 60)
    const seconds = Math.floor(remainingSeconds % 60)

    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds

    return `${formattedMinutes}:${formattedSeconds}`
  }

  render() {
    const {isRunning, timerLimit} = this.state
    const time = this.getFormattedTime()

    const statusText = isRunning ? 'Running' : 'Paused'
    const startOrPauseText = isRunning ? 'Pause' : 'Start'
    const startOrPauseIcon = isRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'

    return (
      <div className="digital-timer-bg">
        <h1 className="heading">Digital Timer</h1>
        <div className="timer-container">
          <div className="timer-display">
            <div className="time">
              <h1>{time}</h1>
              <p>{statusText}</p>
            </div>
          </div>

          <div className="controls-container">
            <div className="start-reset-container">
              <button
                type="button"
                className="control-btn"
                onClick={this.onClickStartOrPause}
              >
                <img
                  src={startOrPauseIcon}
                  alt={isRunning ? 'pause icon' : 'play icon'}
                />
                <p>{startOrPauseText}</p>
              </button>

              <button
                type="button"
                className="control-btn"
                onClick={this.onClickReset}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                />
                <p>Reset</p>
              </button>
            </div>

            <p className="limit-label">Set Timer Limit</p>
            <div className="limit-controller">
              <button
                type="button"
                className="limit-btn"
                onClick={this.onDecrement}
                disabled={isRunning}
              >
                -
              </button>
              <div className="limit-value">
                <p>{timerLimit}</p>
              </div>
              <button
                type="button"
                className="limit-btn"
                onClick={this.onIncrement}
                disabled={isRunning}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimerinit

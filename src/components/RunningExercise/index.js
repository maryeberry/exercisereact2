import React, { Component } from 'react';

class RunningExercise extends Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0,
      running: false,
      laps: []
    };
    this.interval = null;
    this.startTimer = this.startTimer.bind(this);
    this.reset = this.reset.bind(this);
    this.recordLap = this.recordLap.bind(this);
  }

  startTimer() {
    this.interval = setInterval(() => {
      this.setState({ seconds: this.state.seconds + 1 });
    }, 1000);
    this.setState({ running: true });
  }

  reset() {
    clearInterval(this.interval);
    this.setState({ seconds: 0, running: false, laps: [] });
  }

  recordLap() {
    const lapTime = this.formatTime(this.state.seconds);
    const newLaps = this.state.laps.concat(lapTime);
    this.setState({ laps: newLaps });
  }

  formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    let paddedMinutes = '' + minutes;
    if (minutes < 10) {
      paddedMinutes = '0' + minutes;
    }

    let paddedSeconds = '' + secs;
    if (secs < 10) {
      paddedSeconds = '0' + secs;
    }

    return paddedMinutes + ':' + paddedSeconds;
  }

  render() {
    let actionButton = <button onClick={this.startTimer}>Start</button>;

    if (this.state.running) {
      actionButton = <button onClick={this.reset}>Reset</button>;
    }

    let lapList = this.state.laps.map((lap, index) => (
      <p key={index}>Lap {index + 1}: {lap}</p>
    ));

    let display = (
      <div>
        <p>{this.props.name}</p>
        <p>Time: {this.formatTime(this.state.seconds)}</p>
        {actionButton}
        <button onClick={this.recordLap}>Record Lap</button>
        {lapList}
      </div>
    );

    return display;
  }
}

export default RunningExercise;

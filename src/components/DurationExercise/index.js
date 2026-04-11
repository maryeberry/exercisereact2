import React, { Component } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

// DurationExercise displays a single timer-based exercise.
// It reads the exercise name from the URL and the exercises list from navigation params.

class DurationExercise extends Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0,
      running: false
    };
    this.interval = null;
    this.startTimer = this.startTimer.bind(this);
    this.stopTimer = this.stopTimer.bind(this);
    this.reset = this.reset.bind(this);
  }

  startTimer() {
    this.interval = setInterval(() => {
      this.setState({ seconds: this.state.seconds + 1 });
    }, 1000);
    this.setState({ running: true });
  }

  // Stop pauses the timer without resetting the time
  stopTimer() {
    clearInterval(this.interval);
    this.setState({ running: false });
  }

  // Reset stops the timer and sets the time back to zero
  reset() {
    clearInterval(this.interval);
    this.setState({ seconds: 0, running: false });
  }

  formatTime() {
    const minutes = Math.floor(this.state.seconds / 60);
    const secs = this.state.seconds % 60;

    let paddedMinutes = minutes < 10 ? '0' + minutes : '' + minutes;
    let paddedSeconds = secs < 10 ? '0' + secs : '' + secs;

    return paddedMinutes + ':' + paddedSeconds;
  }

  render() {
    // These come from the router — name from the URL, exercises and navigate from props
    const { name, exercises, navigate } = this.props;

    // Find this exercise in the list to get its suggested exercise
    const currentExercise = exercises.find(ex => ex.name === name);
    const suggested = currentExercise ? currentExercise.suggested : null;

    // Show Start button if timer is not running.
    // Show Stop and Reset buttons side by side if timer is running.
    let actionButton = (
      <button style={styles.primaryButton} onClick={this.startTimer}>
        Start
      </button>
    );

    if (this.state.running) {
      actionButton = (
        <div>
          <button style={styles.stopButton} onClick={this.stopTimer}>
            Stop
          </button>
          <button style={styles.secondaryButton} onClick={this.reset}>
            Reset
          </button>
        </div>
      );
    }

    return (
      <div style={styles.container}>
        <h2 style={styles.title}>{name}</h2>
        <p style={styles.count}>Time: {this.formatTime()}</p>

        {actionButton}

        {suggested && (
          <button
            style={styles.suggestedButton}
            onClick={() => navigate('/' + suggested.type + '/' + suggested.name, { state: { exercises } })}
          >
            Try Suggested: {suggested.name}
          </button>
        )}

        <button style={styles.homeButton} onClick={() => navigate('/')}>
          Home
        </button>
      </div>
    );
  }
}

// Styles for the buttons and layout
const styles = {
  container: {
    padding: '20px',
    maxWidth: '400px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '10px',
  },
  count: {
    textAlign: 'center',
    fontSize: '24px',
    marginBottom: '20px',
  },
  primaryButton: {
    display: 'block',
    width: '100%',
    padding: '12px',
    marginBottom: '10px',
    fontSize: '16px',
    backgroundColor: '#1976D2',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  stopButton: {
    display: 'block',
    width: '100%',
    padding: '12px',
    marginBottom: '10px',
    fontSize: '16px',
    backgroundColor: '#F57C00',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  secondaryButton: {
    display: 'block',
    width: '100%',
    padding: '12px',
    marginBottom: '10px',
    fontSize: '16px',
    backgroundColor: '#888',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  suggestedButton: {
    display: 'block',
    width: '100%',
    padding: '12px',
    marginBottom: '10px',
    fontSize: '16px',
    backgroundColor: '#388E3C',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  homeButton: {
    display: 'block',
    width: '100%',
    padding: '12px',
    marginBottom: '10px',
    fontSize: '16px',
    backgroundColor: '#E53935',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

// This wrapper function passes the router info as props into the class component.
// This is needed because class components can't use hooks directly.
function DurationExerciseWrapper() {
  const { name } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // The exercises list was passed along when navigating from Home
  const exercises = location.state ? location.state.exercises : [];

  return (
    <DurationExercise
      name={name}
      exercises={exercises}
      navigate={navigate}
    />
  );
}

export default DurationExerciseWrapper;

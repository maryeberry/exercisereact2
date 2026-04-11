import React, { Component } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

// RepetitionExercise displays a single repetition-based exercise.
// It reads the exercise name from the URL and the exercises list from navigation params.

class RepetitionExercise extends Component {
  constructor(props) {
    super(props);
    this.state = {
      reps: 0
    };
    this.addRep = this.addRep.bind(this);
    this.reset = this.reset.bind(this);
  }

  addRep() {
    this.setState({ reps: this.state.reps + 1 });
  }

  reset() {
    this.setState({ reps: 0 });
  }

  render() {
    // These come from the router — name from the URL, exercises and navigate from props
    const { name, exercises, navigate } = this.props;

    // Find this exercise in the list to get its suggested exercise
    const currentExercise = exercises.find(ex => ex.name === name);
    const suggested = currentExercise ? currentExercise.suggested : null;

    return (
      <div style={styles.container}>
        <h2 style={styles.title}>{name}</h2>
        <p style={styles.count}>Reps: {this.state.reps}</p>

        <button style={styles.primaryButton} onClick={this.addRep}>
          Add Rep
        </button>

        <button style={styles.secondaryButton} onClick={this.reset}>
          Reset
        </button>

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
function RepetitionExerciseWrapper() {
  const { name } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // The exercises list was passed along when navigating from Home
  const exercises = location.state ? location.state.exercises : [];

  return (
    <RepetitionExercise
      name={name}
      exercises={exercises}
      navigate={navigate}
    />
  );
}

export default RepetitionExerciseWrapper;

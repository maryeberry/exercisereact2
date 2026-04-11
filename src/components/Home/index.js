import React from 'react';
import { useNavigate } from 'react-router-dom';
import exercises from '../../exercises';

// FlatList is a React Native concept. Here we build a simple version
// that works the same way: it takes a data array, a renderItem function,
// and a keyExtractor function.

function FlatList({ data, renderItem, keyExtractor }) {
  return (
    <div>
      {data.map((item, index) => (
        <div key={keyExtractor(item, index)}>
          {renderItem({ item })}
        </div>
      ))}
    </div>
  );
}

// Home is the main screen. It shows a list of exercise buttons.
// Pressing a button navigates the user to that exercise screen.

function Home() {
  const navigate = useNavigate();

  // This function runs for each exercise in the list.
  // It returns a button that navigates to the correct screen.
  function renderItem({ item }) {
    return (
      <button
        style={styles.button}
        onClick={() => navigate('/' + item.type + '/' + item.name, { state: { exercises } })}
      >
        {item.name}
      </button>
    );
  }

  // keyExtractor gives each item a unique key using its name.
  function keyExtractor(item) {
    return item.name;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Choose an Exercise</h1>
      <FlatList
        data={exercises}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '400px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  button: {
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
};

export default Home;

import React from 'react';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Skoladministrativt system</h1>
      <h2>HTTP FOREVER</h2>
      <p>Detta är ett exempel på ett skoladministrativt system som Saas-tjänst</p>
      <StudentList />
    </div>
  );
}

export default App;

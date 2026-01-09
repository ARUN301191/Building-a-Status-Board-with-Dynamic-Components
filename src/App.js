import React from 'react'
import './App.css';
import StatusBoard from './component/StatusBoard';
import './styles/StatusBoard.css'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Job Management Application Form</h1>
      </header>
      <main>
        <JobForm />
      </main>
    </div>
  );
}

export default App;

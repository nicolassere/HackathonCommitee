import React from 'react';
import Committee from './components/Committee/Committee';
import Header from './components/Header';

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <Header />
            <main className="pt-16">
                <Committee />
            </main>
        </div>
    );
}

export default App;
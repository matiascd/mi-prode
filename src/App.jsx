import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Fixture from './components/Fixture'; // Crea esta carpeta y mueve el código anterior aquí

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <button 
          onClick={() => supabase.auth.signInWithOAuth({ provider: 'google' })}
          className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold"
        >
          Iniciar Sesión con Google
        </button>
      </div>
    );
  }

  return <Fixture userId={session.user.id} />;
}

export default App;
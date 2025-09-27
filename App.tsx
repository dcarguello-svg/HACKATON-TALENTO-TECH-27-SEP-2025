
import React, { useState, createContext, useMemo } from 'react';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import UserView from './components/UserView';
import Dashboard from './components/Dashboard';
import { User, AuthContextType } from './types';

export const AuthContext = createContext<AuthContextType | null>(null);

const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    const login = (username: string) => {
        setUser({ username });
        setIsLoginOpen(false);
    };

    const logout = () => {
        setUser(null);
    };

    const authContextValue = useMemo(() => ({
        user,
        login,
        logout,
    }), [user]);

    return (
        <AuthContext.Provider value={authContextValue}>
            <div className="min-h-screen bg-slate-50">
                <Header onLoginClick={() => setIsLoginOpen(true)} />
                <main>
                    {user ? <Dashboard /> : <UserView />}
                </main>
                <LoginForm 
                    isOpen={isLoginOpen && !user}
                    onClose={() => setIsLoginOpen(false)}
                />
            </div>
        </AuthContext.Provider>
    );
};

export default App;

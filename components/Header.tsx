
import React, { useContext } from 'react';
import { AuthContext } from '../App';

interface HeaderProps {
    onLoginClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick }) => {
    const auth = useContext(AuthContext);

    return (
        <header className="bg-primary shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                        </svg>
                        <h1 className="text-2xl font-bold text-white ml-2">Salud al Instante</h1>
                    </div>
                    <div>
                        {auth?.user ? (
                            <button
                                onClick={auth.logout}
                                className="px-4 py-2 bg-accent text-white rounded-md hover:bg-amber-600 transition-colors"
                            >
                                Cerrar Sesión
                            </button>
                        ) : (
                            <button
                                onClick={onLoginClick}
                                className="px-4 py-2 bg-secondary text-primary-900 rounded-md hover:bg-teal-300 transition-colors"
                            >
                                Acceso Gestores
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

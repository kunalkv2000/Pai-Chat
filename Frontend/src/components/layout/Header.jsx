import React from 'react';
import { Menu } from 'lucide-react';
import Button from '../ui/Button';
import blackLogo from '../../assets/black.svg';

const Header = ({ onMenuClick }) => {
    return (
        <div className="sm:hidden flex items-center justify-between p-4 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800">
            <div className="flex items-center gap-2">
                {/* Mobile Logo or Title could go here */}
                <img src={blackLogo} alt="Logo" className="w-8 h-8" />
                <span className="font-bold text-lg text-gray-800 dark:text-gray-100">Pagutharivu AI</span>
            </div>
            <Button variant="ghost" size="icon" onClick={onMenuClick}>
                <Menu size={24} />
            </Button>
        </div>
    );
};

export default Header;

import { useEffect, useState } from 'react';
import { assets } from '../assets/assets';

export default function Navbar() {

    const [showMenu, setShowMenu] = useState(false);

    //quando abrir uma janela, o scroll é desativado
    useEffect(() => {
        if (showMenu) { 
            document.body.style.overflow = 'hidden';
        }
        else {
            document.body.style.overflow = 'auto';
        }
    }
    , [showMenu]);
    
    return (
        <header className="adsolute top-0 left-0 w-full h-16 z-10">
            <nav
            className='container mx-auto flex items-center justify-between px-6 py-4 
            bg-transparent md:px-20 lg:px-32'>
                <img src={assets.logo} alt="imagem do logotipo" />

                <ul className='hidden md:flex space-x-8 text-white tracking-wide'>
                    <li>
                        <a href="#Header" className='cursor-pointer hover:text-gray-400'>
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#About" className='cursor-pointer hover:text-gray-400'>
                            Sobre
                        </a>
                    </li>
                    <li>
                        <a href="#Projects" className='cursor-pointer hover:text-gray-400'>
                            Projetos
                        </a>
                    </li>
                    <li>
                        <a href="#Testimonials" className='cursor-pointer hover:text-gray-400'>
                            Testemunhos
                        </a>
                    </li>
                </ul>

                <button className='hidden md:block bg-white px-8 py-2 rounded-full text-black font-bold 
                hover:opacity-50 transition-all duration-300 ease-in-out'>
                    Sign up
                </button>

                <button>
                    <img 
                        src={assets.menu_icon} 
                        alt="imagem menu hamburger" 
                        className='md:hidden cursor-pointer w-7 h-7 hover:opacity-50 transition-all 
                        duration-300 ease-in-out'
                        onClick={() => setShowMenu(!showMenu)}
                    />
                </button>
                
                {/* mobile menu */}
                <div 
                className={`${showMenu ? 'fixed w-full' : 'top-[-320px]'} md:hidden absolute top-0 left-0 
                w-full bg-white py-4 oeverflow-hidden transition-all duration-700 ease-in-out pl-5`}>
                    <button 
                    onClick={() => setShowMenu(!showMenu)}
                    >
                        <img 
                            src={assets.cross_icon} 
                            alt="imagem do logotipo" 
                            className='w-8 p-1 coursor-pointer hover:opacity-20 transition-all duration-300 
                            ease-in-out'
                        />
                    </button>

                    <ul className='text-lg font-medium my-7 text-center'>
                        <li>
                            <a href="#Header" className='cursor-pointer px-4 py-2 rounded-full inline-block
                            hover:opacity-20 transition-all duration-300 
                            ease-in-out'>
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#About" className='cursor-pointer px-4 py-2 rounded-full inline-block
                            hover:opacity-20 transition-all duration-300 
                            ease-in-out'>
                                Sobre
                            </a>
                        </li>
                        <li>
                            <a href="#Projects" className='cursor-pointer px-4 py-2 rounded-full inline-block
                            hover:opacity-20 transition-all duration-300 
                            ease-in-out'>
                                Projetos
                            </a>
                        </li>
                        <li>
                            <a href="#Testimonials" className='cursor-pointer px-4 py-2 rounded-full inline-block
                            hover:opacity-20 transition-all duration-300 
                            ease-in-out'>
                                Testemunhos
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>           
        </header>
    )
}
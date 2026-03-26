import { assets } from "@/assets/assets";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function Footer() {
    return (
        <footer id='Footer' className="mt-14 flex flex-col items-center justify-center bg-gray-900 text-gray-400">
            <div className="container grid grid-cols-1 gap-4 py-14 md:grid-cols-3 md:gap-8">
                <div>
                    <img src={assets.logo_dark} alt="imagem do logotipo dark" />

                    <p className="mt-4 max-w-sm text-sm">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                        Laboriosam dignissimos dicta architecto dolorum recusandae eligendi.
                    </p>
                </div>

                <div>
                    <h3 className="text-gray-200 font-semibold">
                        Empresa
                    </h3>

                    <ul className="mt-4 max-w-sm text-sm flex flex-col gap-2">
                        <li>
                            <a 
                            href="#Hero" 
                            className="hover:opacity-60 hover:ml-2 transition-all
                            duration-500 ease-in-out">
                                Home
                            </a>                            
                        </li>
                        <li>
                            <a 
                            href="#About"
                            className="hover:opacity-60 hover:ml-2 transition-all
                            duration-500 ease-in-out">
                                Sobre
                            </a>
                        </li>
                        <li>
                            <a 
                            href="#Contact"
                            className="hover:opacity-60 hover:ml-2 transition-all
                            duration-500 ease-in-out">
                                Contato conosco
                            </a>
                        </li>
                        <li>
                            <a 
                            href=""
                            className="hover:opacity-60 hover:ml-2 transition-all
                            duration-500 ease-in-out">
                                Política de Privacidade
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-gray-200 font-semibold">
                        Subscreva a sua newsletter
                    </h3>

                    <p className="mt-4 max-w-sm text-sm">
                        As últimas notícias, artigos e recursos, enviados 
                        semanalmente para sua caixa de entrada.
                    </p>
                    
                    <div className="mt-4">
                        <form action="" className="flex flex-row gap-1">
                            <Input 
                            type="email" 
                            placeholder="Insira o seu email"
                            className="bg-gray-800 border-gray-800 text-gray-200" 
                            />
                            <Button type="submit" className="bg-green-600 text-gray-200">
                                Subscrever
                            </Button>
                        </form>
                    </div>
                </div>
            </div>

            <Separator />
                       
            <div className="py-4">
                <p className="text-center text-sm">
                    © 2025 por Marcelo Ribeiro. 
                    Todos os direitos reservados.
                </p>
            </div>
        </footer>
    )
}
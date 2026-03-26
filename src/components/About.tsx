import { assets } from "../assets/assets";
import Button from "./commons/Button";

export default function About() {
    return( 
        <section id='About' className="my-14 mb-26 flex flex-col items-center justify-center">
            <div className="mb-18">
                <h2 className="text-4xl text-center tracking-wide mb-3">
                    <strong className="font-bold mr-1">
                        Sobre
                    </strong>
                    <span className="underline font-light">
                        Nossa Marca
                    </span>
                </h2>
                <p className="capitalize text-center max-w-xl text-md opacity-60">
                    Apaixonados por imóveis, dedicados à sua visão
                </p>
            </div>

            <div className="flex flex-col lg:flex-row lg:gap-10">
                <div className="w-1/2">
                    <img 
                        src={assets.brand_img} 
                        alt="imagem da fachada da empresa"
                        className="max-w-[400px] md:max-w-[520px] p-4 md:p-2" 
                    />
                </div>

                <div className="lg:w-1/2 px-4 mt-10">
                    <div className="flex flex-row space-x-12 my-7">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">
                                10+
                            </span>
                            <span className="text-sm">Anos de Excelência</span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">
                                12+
                            </span>
                            <span className="text-sm">Projetos Completos</span>
                        </div>
                    </div>

                    <div className="flex flex-row space-x-12 my-7">
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">
                                20+
                            </span>
                            <span className="text-sm">Imoveis Vendidos</span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-3xl font-bold">
                                25+
                            </span>
                            <span className="text-sm">Projetos em Andamento</span>
                        </div>
                    </div>

                    <p className="text-md max-w-md my-7 opacity-60 tracking-wide">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, ipsam 
                        doloremque neque reprehenderit soluta ullam tenetur aliquam deleniti ad earum. 
                        A accusamus laborum maiores cumque rem, quod commodi laboriosam voluptates.
                    </p>

                    <Button title="Saiba Mais" />
                </div>
            </div>
        </section>
    )
}
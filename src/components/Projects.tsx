import { Card, CardContent } from "./ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel"
import { projectsData } from "../assets/assets"
import { useState } from "react"

export default function Projects() {

    const [projects] = useState(projectsData)
    
    return (
        <section id="Projects" className="mt-14 mb-26 flex flex-col items-center justify-center">
            <div className="mb-18">
                <h2 className="text-4xl text-center tracking-wide mb-3">
                    <strong className="font-bold mr-1">
                        Projetos
                    </strong>
                    <span className="underline font-light">
                        Completados
                    </span>
                </h2>
                <p className="capitalize text-center max-w-xl text-md opacity-60">
                    criando espaços, construindo legados - explore nosso portfólio
                </p>
            </div>

            <div className="flex flex-row flex-wrap justify-center gap-4">
                <Carousel className="w-full max-w-7xl">
                    <CarouselContent className="-ml-1">
                        {projects.map((project, index) => (
                            <CarouselItem key={index} className="pl-1 md:basis-1/2 lg:basis-1/4">
                                <div className="p-0">
                                    <Card>
                                        <CardContent className="flex flex-col aspect-square items-center 
                                        justify-center">
                                            <img src={project.image} alt="" />

                                            <div className="bg-white absolute bottom-[15px] px-4 py-1 
                                            border border-gray-200 elevation-2 shadow-lg w-[200px]">
                                                <h3 className="text-md font-bold">
                                                    {project.title}
                                                </h3>
                                                <p className="text-sm opacity-60">
                                                    {project.price} - {project.location}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </section>
    )
}
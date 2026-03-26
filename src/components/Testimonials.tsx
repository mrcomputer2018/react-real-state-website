import { Star } from 'lucide-react'
import { testimonialsData } from '../assets/assets'

export default function Testimonials() {
    return (
        <section id='Testimonials' className="my-14 mb-26 flex flex-col items-center justify-center">
            <div className="mb-18">
                <h2 className="text-4xl text-center tracking-wide mb-3">
                    <strong className="font-bold mr-1">
                        Testemunhos
                    </strong>
                    <span className="underline font-light">
                        de Clientes
                    </span>
                </h2>
                <p className="capitalize text-center max-w-xl text-md opacity-60">
                    histórias reais de quem encontrou um lar conosco
                </p>
            </div>

            <div className="flex flex-row justify-center gap-6 max-w-7xl">
                {testimonialsData.map((testimonial, index) => (
                    <div key={index} 
                    className="flex flex-col items-center justify-center px-6 py-4 space-x-8 bg-white 
                    rounded-lg shadow-md max-w-[310px]">
                        <img src={testimonial.image} alt="profile" className="w-20 h-20 rounded-full mb-4" />

                        <div className="mb-4 flex flex-col items-center justify-center">
                            <h3 className="text-center text-xl font-bold">
                                {testimonial.name}
                            </h3>
                            <span className='text-center text-md font-light'>
                                {testimonial.title}
                            </span>
                        </div>

                        <div className="text-center text-md font-light mb-4">
                           {[...Array(testimonial.rating)].map((_, index) => {
                                return <Star className="w-5 h-5 inline text-yellow-500" key={index} />
                           })}
                        </div>

                        <p className="text-center text-sm font-light mb-4 px-2">
                            {testimonial.text}
                        </p>
                    </div>
                ))}
            </div>

        </section>
    )
}
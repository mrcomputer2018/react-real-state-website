import { useState } from "react";
import Button from "./commons/Button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import emailjs from '@emailjs/browser';
import { toast } from "sonner"
import { MessageCircle } from "lucide-react";

export default function Contact() {

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

    const [ name, setName ] = useState('');
    const [ email, setEmail ] = useState('');
    const [ message, setMessage ] = useState('');
    const [ loading, setLoading ] = useState(false);

    function sendMail(event: React.FormEvent<HTMLFormElement>) {

        event.preventDefault();

        setLoading(true);
        //podemos validar com zod e react-hook-form
        if (!name || !email || !message) {
            setLoading(false);
            console.log('Preencha todos os campos');
            return;
        }

        emailjs
        .send(serviceId, templateId, {
            name,
            email,
            message
        }, publicKey)
        .then(
            () => {
                console.log('SUCCESS!');

                setLoading(false);

                toast("Sucesso!!!", {
                    className:
                        "bg-background border !border-green-600 !text-green-600",
                    description: "Mensagem enviada com sucesso!",
                    duration: 5000,
                    icon: (
                        <MessageCircle className="mr-2 h-4 w-4 !text-green-600" />
                    ),
                });
            },
            (error) => {
                console.log('FAILED...', error.text);
                
                setLoading(false);

                toast("Error!!!", {
                    className:
                        "bg-background border !border-red-600 !text-red-600",
                    description: "Erro ao enviar mensagem!!!",
                    duration: 5000,
                    icon: (
                        <MessageCircle className="mr-2 h-4 w-4 !text-red-600" />
                    ),
                });
            },
        );
    }

    return (
        <section id="Contact" className="mt-14 mb-26 flex flex-col items-center justify-center">
            <div className="mb-18">
                <h2 className="text-4xl text-center tracking-wide mb-3">
                    <strong className="font-bold mr-1">
                       Entre em 
                    </strong>
                    <span className="underline font-light">
                        Contato Conosco
                    </span>
                </h2>
                <p className="capitalize text-center max-w-xl text-md opacity-60">
                    pronto para fazer uma mudança? vamos construir seu futuro juntos.
                </p>
            </div>

            <div className="w-full max-w-4xl">
                <Card className="">
                    <CardContent>
                        <form onSubmit={sendMail}>
                            <div className="flex flex-row gap-4 mb-6 ">
                                <div className="flex flex-col gap-2 w-1/2">
                                    <Label htmlFor="name" className="text-md">
                                        Nome
                                    </Label>
                                    <Input 
                                        id="name"
                                        type="text" 
                                        placeholder="digite seu nome...."
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="flex flex-col gap-2 w-1/2">
                                    <Label htmlFor="email" className="text-md">
                                        E-mail
                                    </Label>
                                    <Input 
                                        id="email"
                                        type="email"
                                        placeholder="digite seu email...."
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 mb-10">
                                 <Label htmlFor="message" className="text-md">
                                    Mensagem
                                </Label>
                                <Textarea
                                    placeholder="Mensagem" 
                                    id="message" 
                                    rows={10}
                                    required
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    />
                            </div>

                            <div className="flex justify-center">
                                {loading ? 
                                    <Button loading={loading}/> 
                                    : 
                                    <Button type="submit" title="Enviar mensagem"/>}
                            </div>                                
                        </form>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}
"use client"
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Image from 'next/image'
import Link from 'next/link'

type FormType = 'sign-in' | 'sign-up'

const AuthFormSchema = (formType: FormType) => {
    return z.object({
        correoElectronico: z.email("Correo electrónico inválido"),
        nombreCompleto: formType === 'sign-up' ? z.string().min(2, "El nombre completo debe tener al menos 2 caracteres").max(50, "El nombre completo no puede exceder los 50 caracteres") : z.string().optional(),
    })
}


const AuthForm = ({ type }: { type: FormType }) => {

    // Estados
    const [isCargando, setIsCargando] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const formSchema = AuthFormSchema(type)

    // 1. Define your form.
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            nombreCompleto: "",
            correoElectronico: "",
        },
    })
    // 2. Define a submit handler.
    const onSubmit = async (values: z.infer<typeof formSchema>) => {

        console.log(values)
    }
    return (
        <>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="auth-form">
                    <h1 className='form-title'>
                        {type === 'sign-in' ? 'Iniciar Sesión' : 'Crear Cuenta'}
                    </h1>
                    {type === 'sign-up' &&
                        <FormField
                            control={form.control}
                            name="nombreCompleto"
                            render={({ field }) => (

                                <FormItem>
                                    <div className='shad-form-item'>

                                        <FormLabel className='shad-form-label'>Nombre completo</FormLabel>
                                        <FormControl>
                                            <Input
                                                className='shad-input'
                                                placeholder="Pon tu nombre completo." {...field} />
                                        </FormControl>
                                    </div>

                                    <FormMessage className='shad-form-message' />
                                </FormItem>
                            )}
                        />
                    }
                    <FormField
                        control={form.control}
                        name="correoElectronico"
                        render={({ field }) => (

                            <FormItem>
                                <div className='shad-form-item'>

                                    <FormLabel className='shad-form-label'>Correo Electrónico</FormLabel>
                                    <FormControl>
                                        <Input
                                            className='shad-input'
                                            placeholder="Pon tu Email." {...field} />
                                    </FormControl>
                                </div>

                                <FormMessage className='shad-form-message' />
                            </FormItem>
                        )}
                    />
                    <Button className='form-submit-button' type="submit" disabled={isCargando}>
                        {type === 'sign-in' ? 'Iniciar Sesión' : 'Crear Cuenta'}
                        {isCargando && (
                            <Image src={'/assets/icons/loader.svg'} alt='Cargando' width={24} height={24} className='animate-spin ml-2' />
                        )}
                    </Button>
                    {
                        errorMessage && <p className='error-message'>
                            *{errorMessage}
                        </p>
                    }
                    <div className='body-2 flex justify-center'>
                        <p>{
                            type === 'sign-in' ? "¿no tienes una cuenta?" : "¿ya tienes una cuenta?"}</p>
                        <Link href={type === "sign-in" ? '/sign-up' : '/sign-in'} className='ml-1 font-medium text-brand'>
                            {type === 'sign-in' ? 'Regístrate' : 'Inicia Sesión'}
                        </Link>
                    </div>
                </form>
            </Form>
            {/* OPT verficaciones */}
        </>
    )
}

export default AuthForm
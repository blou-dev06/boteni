import { addKeyword, utils } from '@builderbot/bot'
import { appendLead } from '../services/googleSheets.service'

const serviceNames: Record<string, string> = {
    '1': 'Automatización + Chatbot',
    '2': 'Landing Pages',
    '3': 'Creación de Branding',
    '4': 'Diseño',
    '5': 'Contenido (IA + Orgánico)',
    '6': 'Desarrollo de Software',
}

const serviceApproaches: Record<string, string[]> = {
    '1': ['Atención al cliente 24/7', 'Ventas y conversión', 'Soporte técnico', 'Encuestas y retroalimentación'],
    '2': ['Landing de captación', 'Landing de ventas', 'Landing de eventos', 'Landing de producto'],
    '3': ['Logo e identidad visual', 'Manual de marca', 'Brand strategy', 'Rebranding'],
    '4': ['UI/UX Design', 'Social Media', 'Presentaciones', 'Material publicitario'],
    '5': ['IA para contenido masivo', 'Contenido orgánico SEO', 'Copywriting estratégico', 'Calendario editorial'],
    '6': ['Aplicaciones web', 'APIs y sistemas', 'Apps móviles', 'E-commerce'],
}

const serviceDescriptions: Record<string, string> = {
    '1': 'Automatización de procesos y creación de chatbots inteligentes para tu negocio.',
    '2': 'Diseño y desarrollo de landing pages de alta conversión.',
    '3': 'Creación de identidad visual y branding memorable para tu marca.',
    '4': 'Diseño gráfico profesional para todos tus materiales visuales.',
    '5': 'Generación de contenido con inteligencia artificial y estrategias orgánicas.',
    '6': 'Desarrollo de software a medida para escalar tu negocio.',
}

export const flowCollectData = addKeyword(utils.setEvent('COLLECT_DATA'))
    .addAction(async (ctx, { state, flowDynamic }) => {
        const serviceKey = state.get('selectedServiceKey') || ctx.body.trim()
        const serviceName = serviceNames[serviceKey] || state.get('selectedService') || 'tu servicio'
        await state.update({ selectedService: serviceName, selectedServiceKey: serviceKey })

        const approaches = serviceApproaches[serviceKey] || ['Otro enfoque']
        const body = [
            '*🎯 ¡Excelente!*',
            '',
            `Has seleccionado: *${serviceName}*`,
            '',
            serviceDescriptions[serviceKey] || '',
            '',
            '¿Cuál es el *enfoque* que buscas?',
            '',
            ...approaches.map((a, i) => `${i + 1}. ${a}`),
            '',
            '_Responde con el *número* (1-4) del enfoque que prefieras._',
        ].join('\n')

        await flowDynamic([{ body, delay: 500 }])
    })
    .addAction({ capture: true }, async (ctx, { state, fallBack, gotoFlow }) => {
        const option = ctx.body.trim()
        const serviceKey = state.get('selectedServiceKey')
        const approaches = serviceApproaches[serviceKey] || []

        if (!approaches[parseInt(option) - 1]) {
            return fallBack('Por favor, responde con un *número del 1 al 4*.')
        }

        await state.update({ selectedApproach: approaches[parseInt(option) - 1] })
        return gotoFlow(flowNameEmail)
    })

export const flowNameEmail = addKeyword(utils.setEvent('NAME_EMAIL'))
    .addAction(async (ctx, { state, flowDynamic }) => {
        await flowDynamic([{
            body: [
                '*📝 Cuéntanos sobre tu proyecto*',
                '',
                'Para comenzar, ¿cuál es tu *nombre completo*?',
            ].join('\n'),
            delay: 500,
        }])
    })
    .addAction({ capture: true }, async (ctx, { state }) => {
        await state.update({ name: ctx.body })
    })
    .addAction(async (ctx, { state, flowDynamic }) => {
        await flowDynamic([{
            body: [
                '*📧 ¡Perfecto!* Ahora tu *correo electrónico*.',
                '',
                '_Ejemplo: tuemail@correo.com_',
            ].join('\n'),
            delay: 500,
        }])
    })
    .addAction({ capture: true }, async (ctx, { state, fallBack }) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(ctx.body.trim())) {
            return fallBack('Por favor, ingresa un *email válido*. Ejemplo: usuario@ejemplo.com')
        }
        await state.update({ email: ctx.body.trim() })
    })
    .addAction(async (ctx, { state, flowDynamic }) => {
        const service = state.get('selectedService') || 'tu servicio'
        const approach = state.get('selectedApproach') || 'general'
        const body = [
            `*💡 ¡Cuéntanos tu idea!*`,
            '',
            `Describe tu proyecto o idea para el servicio de *${service}* con enfoque *${approach}*.`,
            '',
            '_Cuanto más detalles nos des, mejor podremos ayudarte._',
        ].join('\n')
        await flowDynamic([{ body, delay: 500 }])
    })
    .addAction({ capture: true, idle: 60000 }, async (ctx, { state }) => {
        await state.update({ projectIdea: ctx.body })
    })
    .addAction(async (ctx, { state, flowDynamic }) => {
        await flowDynamic([{
            body: [
                '*📎 Referencias y assets*',
                '',
                '¿Tienes imágenes, documentos o referentes que quieras compartirnos?',
                '',
                '_Puedes enviar fotos, archivos PDF, links a referencias, etc._',
                '_Si no tienes ninguno por ahora, simplemente escribe *ninguno*._',
            ].join('\n'),
            delay: 500,
        }])
    })
    .addAction({ capture: true, idle: 60000 }, async (ctx, { state }) => {
        await state.update({ assets: ctx.body })
    })
    .addAction(async (ctx, { state, flowDynamic }) => {
        const summary = [
            '*✅ ¡Resumen de tu solicitud!*',
            '',
            '━━━━━━━━━━━',
            '*Servicio:* ' + (state.get('selectedService') || 'N/A'),
            '*Enfoque:* ' + (state.get('selectedApproach') || 'N/A'),
            '━━━━━━━━━━━',
            '',
            '*Nombre:* ' + (state.get('name') || ctx.name || 'Usuario'),
            '*Email:* ' + (state.get('email') || 'N/A'),
            '',
            '*Idea:* ' + (state.get('projectIdea') || 'N/A'),
            '',
            '*Referencias:* ' + (state.get('assets') || 'Ninguno'),
            '',
            '━━━━━━━━━━━',
            '',
            '¡Gracias por tu interés! 🎉',
            'Nuestro equipo de Enigle se pondrá en contacto contigo pronto.',
            '',
            '🌐 https://enigle.online',
        ].join('\n')

        await flowDynamic([{ body: summary, delay: 500 }])

        await appendLead({
            name: state.get('name') || ctx.name || 'Usuario',
            email: state.get('email') || '',
            service: state.get('selectedService') || '',
            approach: state.get('selectedApproach') || '',
            projectIdea: state.get('projectIdea') || '',
            assets: state.get('assets') || '',
        })
    })
    .addAction(async (_, { endFlow }) => {
        return endFlow('¡Hasta pronto! 👋')
    })

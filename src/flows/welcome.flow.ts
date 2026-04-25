import { addKeyword, utils } from '@builderbot/bot'
import { flowServices } from './services.flow'

export const welcomeFlow = addKeyword(['hola', 'hello', 'hi', 'buenas', 'buenos dias', 'buenas tardes'])
    .addAnswer([
        '*👋 ¡Bienvenido a Enigle!*',
        '',
        'Somos una *agencia de IA* especializada en transformar ideas en resultados digitales.',
        '',
        '━━━━━━━━━━━',
        '*Nuestros servicios:*',
        '━━━━━━━━━━━',
        '',
        '*1.* 🤖 Automatización + Chatbot',
        '*2.* 🌐 Landing Pages',
        '*3.* 🎨 Creación de Branding',
        '*4.* ✏️ Diseño',
        '*5.* 📱 Contenido (IA + Orgánico)',
        '*6.* 💻 Desarrollo de Software',
        '',
        '_Responde con el *número* (1-6) del servicio que te interese._',
    ].join('\n'), { capture: true })
    .addAction(async (ctx, { gotoFlow, fallBack }) => {
        const option = ctx.body.trim()

        if (option === '1') return gotoFlow(flowServices)
        if (option === '2') return gotoFlow(flowServices)
        if (option === '3') return gotoFlow(flowServices)
        if (option === '4') return gotoFlow(flowServices)
        if (option === '5') return gotoFlow(flowServices)
        if (option === '6') return gotoFlow(flowServices)

        return fallBack('Por favor, responde con un *número del 1 al 6*. Ejemplo: *3*')
    })

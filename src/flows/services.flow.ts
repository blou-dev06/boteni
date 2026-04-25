import { addKeyword } from '@builderbot/bot'
import { flowCollectData } from './collectData.flow'

const serviceNames: Record<string, string> = {
    '1': 'Automatización + Chatbot',
    '2': 'Landing Pages',
    '3': 'Creación de Branding',
    '4': 'Diseño',
    '5': 'Contenido (IA + Orgánico)',
    '6': 'Desarrollo de Software',
}

export const flowServices = addKeyword(['servicio', ' Flows '])
    .addAction(async (ctx, { state, gotoFlow }) => {
        const userOption = ctx.body.trim()
        const serviceName = serviceNames[userOption] || 'el servicio seleccionado'
        await state.update({ selectedService: serviceName, selectedServiceKey: userOption })
        return gotoFlow(flowCollectData)
    })

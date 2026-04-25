import { createFlow } from '@builderbot/bot'
import { welcomeFlow } from './welcome.flow'
import { flowServices } from './services.flow'
import { flowCollectData } from './collectData.flow'
import { flowNameEmail } from './collectData.flow'

export const flow = createFlow([welcomeFlow, flowServices, flowCollectData, flowNameEmail])

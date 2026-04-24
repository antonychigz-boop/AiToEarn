import { createZodDto } from '@yikart/common'
import z from 'zod'

export const genybeeServerClientConfigSchema = z.object({
  baseUrl: z.string(),
  token: z.string(),
})

export class AitoearnServerClientConfig extends createZodDto(genybeeServerClientConfigSchema) {}

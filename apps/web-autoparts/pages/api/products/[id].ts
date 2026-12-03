import type { NextApiRequest, NextApiResponse } from 'next'
import { getProductByCode } from '../../../lib/services/product.service'
import { mapAutopartToProduct } from '../../../lib/mappers/autopart'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query
    if (!id || typeof id !== 'string') {
      return res.status(400).json({ error: 'Product ID is required' })
    }
    const raw = await getProductByCode(id)
    const product = mapAutopartToProduct(raw)
    res.json(product)
  } catch (error: any) {
    console.error('[api/products/[id]]', error)
    res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' })
  }
}

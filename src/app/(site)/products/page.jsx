import ShopCardComponent from '../../../components/shop/ShopCardComponent'
import React from 'react'
import { getAllProducts } from '@/service/product.service'

export default function Page() {
  return (
    <div>
        <ShopCardComponent />
    </div>
  )
}

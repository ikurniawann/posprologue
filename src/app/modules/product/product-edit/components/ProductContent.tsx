import React from 'react'
import {useProductTab} from '../core/TabProvider'
import {ProductCollection} from './ProductCollection'
import {ProductGeneral} from './ProductGeneral'
import {ProductVariant} from './ProductVariant'

const ProductContent = () => {
  const {selectedTab} = useProductTab()
  return (
    <>
      {selectedTab === 0 && <ProductGeneral />}
      {selectedTab === 1 && <ProductVariant />}
      {selectedTab === 2 && <ProductCollection />}
    </>
  )
}

export {ProductContent}

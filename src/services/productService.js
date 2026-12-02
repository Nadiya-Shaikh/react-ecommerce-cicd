import { products } from '../data/products.js'

// Simulates fetching one product from a server.
// It resolves with the product or rejects with an error if the id is wrong.
export function getProductById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = products.find((p) => p.id === Number(id))

      if (found) {
        resolve(found)
      } else {
        reject(new Error('Product not found'))
      }
    }, 400)
  })
}

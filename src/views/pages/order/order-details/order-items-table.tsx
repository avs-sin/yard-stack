// Component Imports
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const products = [
  { name: 'Oneplus 10', detail: 'Storage: 128gb', price: '$896', qty: 3, total: 2688, image: 'oneplus.webp' },
  { name: 'Nike Air Jordan', detail: 'Size: 8UK', price: '$392', qty: 1, total: 392, image: 'nikejordan.webp' },
  { name: 'Wooden Chair', detail: 'Material: Wooden', price: '$841', qty: 2, total: 1682, image: 'woodenchair.webp' },
  { name: 'Face Cream', detail: 'Gender: Women', price: '$813', qty: 2, total: 1626, image: 'facecream.webp' }
]

const OrderItemsTable = () => {
  return (
    <Card className='shadow-none'>
      <CardHeader className='flex flex-row items-center justify-between'>
        <h5 className='text-foreground text-lg font-medium'>Order details</h5>
        <Button variant='link' className='text-primary h-auto p-0'>
          Edit
        </Button>
      </CardHeader>
      <CardContent className='p-0'>
        <Table className='overflow-x-auto'>
          <TableHeader>
            <TableRow className='border-t *:first:pl-6 *:last:pr-6'>
              <TableHead>Product</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map(product => (
              <TableRow key={product.name} className='*:first:pl-6 *:last:pr-6'>
                <TableCell>
                  <div className='flex items-center gap-4'>
                    <div className='bg-muted flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md'>
                      <img
                        src={`/images/ecommerce-orders/${product.image}`}
                        alt={product.name}
                        className='size-8 object-contain'
                      />
                    </div>
                    <div>
                      <div className='text-foreground font-medium'>{product.name}</div>
                      <div className='text-muted-foreground text-sm'>{product.detail}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{product.price}</TableCell>
                <TableCell>{product.qty}</TableCell>
                <TableCell>{product.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className='flex justify-end pt-4'>
        <ul className='grid grid-cols-2 gap-x-8 gap-y-2 text-sm'>
          <li className='text-muted-foreground'>Subtotal:</li>
          <li className='font-medium'>$2093</li>
          <li className='text-muted-foreground'>Discount:</li>
          <li className='font-medium'>$2</li>
          <li className='text-muted-foreground'>Tax:</li>
          <li className='font-medium'>$28</li>
          <li className='text-muted-foreground'>Total:</li>
          <li className='font-medium'>$2113</li>
        </ul>
      </CardFooter>
    </Card>
  )
}

export default OrderItemsTable

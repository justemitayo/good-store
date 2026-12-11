'use client'
import { CartCard } from '../content/cartCard'
import { CircleChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { useCartStore } from '../store/cart.store'
import { Button } from '@/components/ui/button'
import { useCreateOrder } from '../hook/order/mutate'
import { alerProp, Alert } from '@/components/ui/alert'
import { useAuthStore } from '../store/auth.store'
import { CartCardSkeleton } from '@/components/ui/cartCardSkeleton'

export default function CartPage () {
  const router = useRouter();

  const {auth} =  useAuthStore()

  const {cart, clearCart, hasHydrated} = useCartStore();
    const [alert, setAlert] = useState<alerProp | null>(null);

  const createOrder = useCreateOrder()

  const subTotalCartPrice = useMemo(() => {
    return cart.reduce((total, item) => {
      return total + (item.price * item.cartQuantity)
    }, 0)
  }, [cart])

  const initialVAT = Math.round((subTotalCartPrice * 0.007 ));

  const TotalCartPrice = Math.round((subTotalCartPrice + initialVAT ) );

  const handleCheckout = async(e?: React.FormEvent) => {
    e?.preventDefault();
    if(cart.length === 0 || createOrder.isPending) return;
    createOrder.mutate(
      {
        cart
      },
      {
        onSuccess: () => {
          clearCart()
        },
        onError: (err) => {
          const message = err instanceof Error ? err.message : 'Something went wrong while placing your order.';
          setAlert({
            title: 'Checkout failed',
            description: message
          })
        }
      }
    )
  }

  const handleClick = () => {
    if(auth) {
      handleCheckout()
    } else{
      setAlert({
        title: 'Checkout failed',
        description: 'Log in to continue this action'
      })
    }
  }
  return (
    <div className='container-layout flex items-center justify-center w-full overflow-hidden '>
      <div className='px-section flex flex-col h-[87vh] w-full'>
      <div className='flex flex-[10] items-center gap-10'>
        <CircleChevronLeft  size={30} className='cursor-pointer' onClick={() => router.back()}/>
          <div  className=' flex items-center justify-center'>
            <h1 className='text-2xl tracking-[1.05]'>YOUR SELECTIONS</h1>
          </div>  
      </div>
        <div className='flex-[70] min-h-0 flex justify-center p-4 overflow-y-auto'>
          <div className='w-full max-w-[816px] flex flex-row flex-wrap content-start items-start justify-start gap-4'>
          {!hasHydrated ? (
            <>
              {Array.from({ length: 2 }).map((_, index) => (
                <CartCardSkeleton key={index} />
              ))}
            </>
          ) : (
            <CartCard />
          )}
          </div>
        </div>
        <div className='flex-[20] pl-18 pt-4 flex flex-col justify-between border-t border-t-purple-500'>
          <div className='flex flex-col gap-1'>
          <p className='text-xl tracking-[1.05]'>subTotal: ${subTotalCartPrice}</p>
          <p className='text-lg tracking-[1.05]'>VAT: ${initialVAT.toFixed(2)}</p>
          <p className='text-2xl tracking-[1.05]'>Total: ${TotalCartPrice.toFixed(2)}</p>
          </div>
          <div className= 'flex items-center justify-center'>
          <Button
            size="lg"
            disabled={cart.length === 0 || createOrder.isPending}
            className="text-purple-500 cursor-pointer w-[30%] disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleClick}
          >
            {createOrder.isPending ? 'Checking out...' : 'Checkout'}
          </Button>
          </div>
        </div>
      </div>

            {alert && (
              <Alert
                title={alert.title}
                description={alert.description}
                onClose={() => setAlert(null)}
              />
            )}
    </div>
  )
}

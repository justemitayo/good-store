'use client'
import React, { useState } from 'react'
import { useAuthStore } from '../store/auth.store'
import { ChevronDown, CircleChevronLeft, LockKeyhole, LogOut, Package, User } from 'lucide-react'
import { useRouter } from 'next/navigation';
import { useLogout, useResetPasswordOTP } from '../hook/user/mutate';
import { useQueryClient } from '@tanstack/react-query';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Input } from '@/components/primitives/input';
import { Button } from '@/components/ui/button';
import { validateEmail } from '@/lib/utils';
import { alerProp, Alert } from '@/components/ui/alert';
import { useGetOrder } from '../hook/order/query';
import OrderCard from '../content/orderCard';

export default function AccountPage() {
  const {auth} = useAuthStore();
  const router = useRouter();
  const [openDetail, setOpenDetail] = useState(false);
  const [openOrder, setOpenOrder] = useState(false);
  const [openSecurity, setOpenSecurity] = useState(false);  
  const [alert , setAlert] = useState<alerProp | null>(null);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const logout = useLogout();
  const {clearAuth} = useAuthStore();
  const queryclient = useQueryClient();
  const resetPasswordOTP = useResetPasswordOTP();
  const {data, isLoading, isError} = useGetOrder();

  const resetAll = () => {
    clearAuth();
    queryclient.clear();
    router.replace('/')
  }; 
 
  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        resetAll();
      },
    })
  };



    const handleReset = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault(); 
      const isEmailValid = validateEmail(email)
      if(!isEmailValid) {
        setEmailError(true);
        return
      } else {
        setEmailError(false)
      }
      localStorage.setItem('userMail', email)
      resetPasswordOTP.mutate(
        {email},
        {
          onSuccess: () => {
            router.push('/auth/verify-otp?flow=reset-password')
          },
          onError: () => {
            setAlert({
                title:"Invalid Email",
                description: "The Email you entered is incorrect. Please try again."
            })
          }
        }
      )
    }

  return (
    <div className='container-layout flex items-center justify-center w-full overflow-hidden '>
      <div className='px-section flex flex-col h-[87vh] w-full'>
        <div className='flex flex-[10] items-center gap-10 border-b border-b-gray-200 p-3'>
          <CircleChevronLeft  size={40} className='cursor-pointer' onClick={() => router.back()}/>
          <div className='flex flex-col gap-1 '>
            <h1 className='text-3xl font-extrabold'>{`Welcome back, ${auth?.userInfo?.username}`}</h1>
            <p>Manage your Goodstore account</p>
          </div>
        </div>

        <div className='flex-[80] min-h-0 flex flex-col p-6 overflow-y-auto gap-10'>
         <div className='px-section'>
          <div className='flex gap-10 items-center'>
            <div className='flex gap-5 items-center'>
              <User size={21} />
              <h1 className='text-xl font-bold'>Account Details</h1>
            </div>
            <ChevronDown size={21} className={`transition-transform duration-200 cursor-pointer ${openDetail ? 'rotate-180': '' }`} onClick={() => setOpenDetail((prev) => !prev)}/>
          </div>
          {openDetail && (
            <div className='p-6 px-section gap-5 flex flex-col'>
              <div className='flex gap-2'>
                <h1 className='text-lg font-bold'>Username:</h1>
                <h1 className='text-lg font-bold'>{auth?.userInfo?.username}</h1>
              </div>
              <div className='flex gap-2'>
                <h1 className='text-lg font-bold'>Email:</h1>
                <h1 className='text-lg font-bold'>{auth?.userInfo?.email}</h1>
              </div>
            </div>
          )}
         </div>

         <div className='px-section py-2'>
          <div className='flex gap-10 items-center'>
            <div className='flex gap-5 items-center'>
              <Package size={21} />
              <h1 className='text-xl font-bold'>My order</h1>
            </div>
            <ChevronDown size={21} className={`transition-transform duration-200 cursor-pointer ${openOrder ? 'rotate-180': '' }`} onClick={() => setOpenOrder((prev) => !prev)}/>
          </div>
          {openOrder && (
 
              data?.data?.map((order) => (
              <div className='flex flex-col gap-2 py-2' key={order._id} >
                 <OrderCard  order={order} isError={isError} isLoading={isLoading}/>
              </div>
            ))
          )}

         </div>

         <div className='px-section'>
          <div className='flex gap-10 items-center'>
            <div className='flex gap-5 items-center'>
              <LockKeyhole size={21} />
              <h1 className='text-xl font-bold'>Change Password</h1>
            </div>
            <ChevronDown size={21} className={`transition-transform duration-200 cursor-pointer ${openSecurity ? 'rotate-180': '' }`} onClick={() => setOpenSecurity((prev) => !prev)}/>
          </div>

          {openSecurity && (
            <form
            onSubmit={handleReset}
            className="px-section w-full max-w-[600px] space-y-10 rounded-2xl bg-transparent py-10 shadow-sm "
          >
            <div className="space-y-2 flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-medium leading-none text-foreground"
              >
                Email Address
              </label>
              <Input
                variant="email"
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (emailError) setEmailError(false)
                }}
                error= {emailError}
                required
                placeholder="Your email address"
                className="w-full"
              />
            </div>
      
      
            <Button
              type="submit"
              disabled={resetPasswordOTP.isPending}
              className="w-full font-medium cursor-pointer"
            >
              {resetPasswordOTP.isPending ? 'loading...' : 'Reset OTP'}
            </Button>
          </form>
          )}
                {alert && (
                  <Alert
                    title={alert.title}
                    description={alert.description}
                    onClose={() => setAlert(null)}
                        />
                      )}
         </div>


        </div>

        <div className='flex-[10] items-center text-red-700 cursor-pointer'>
            <AlertDialog>
            <AlertDialogTrigger>
              <div className='flex gap-5 items-center cursor-pointer'>
                <LogOut size={21} />
                <h1 className='text-xl font-bold'>Logout</h1>
              </div>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will log you out.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleLogout}>Logout</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
        </div>
      </div>


    </div>
  )
}



import {FC} from 'react';
import {cva, VariantProps} from 'class-variance-authority';
import {ButtonHTMLAttributes} from 'react';
import { Loader } from 'lucide-react';


const buttonvariants = cva('active:scale inline-flex items-center justify-center rounded-md text-sm font-medium',{
  variants: {
    variant: {
       default: 'bg-slate-900 text-white hover:bg-slate-800',
       ghost: 'bg-transparent hover:text-slate-900 hover:bg-slate-200',
    },
    size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-9 px-2',
        lg: 'h-11 px-8'
    },
    defaultVariants: {
        variant: 'default',
        size: 'default',
    }


  }
},)

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonvariants>{
    isLoading? : boolean
}
const Button: FC<ButtonProps> = ({className, children, variant, isLoading, size, ...props}) =>     {
    return <button className='' disabled = {isLoading} {...props}>{
    isLoading ? <Loader className='mr-2 h-4 animate-spin'/> : null}
    {children}
    </button>
}

export default Button;
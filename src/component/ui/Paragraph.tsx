import React from 'react'
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot"
import { cn } from "../../lib/utils"
 const paragraphtag=cva(['border','rounded'],{

    variants:{
        variant:{
            default:["bg-gray-300","text-black","m-5","p-2"],
            success:['bg-blue-300', 'text-white','m-5',"p-2"],
            error:['bg-red-300','text-white','m-5',"p-2"]
        },
        size:{
            default:['text-base'],
            sm:['text-sm'],
            md:['text-md'],
            lg:['text-lg'],
            xl:['text-xl'],
            xxl:['text-2xl'],
        },
    },
    defaultVariants:{
        variant:'default',
        size:'default'
    }
   
})

 function Paragraph({
    className,
    variant='default',
    size='default',
    asChild=false,
    ...props
}:React.ComponentProps<'p'>&
VariantProps<typeof paragraphtag>&
 { asChild?: boolean }){
     const Tag = asChild ? Slot : "p";
  return (
    <Tag
    data-slot="paragraph"
    data-variant={variant}
    data-size={size}
    className={cn(paragraphtag({ variant, size }), className)}
    {...props}
  />
  );
}

export{Paragraph}

